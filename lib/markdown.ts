// Markdown to HTML for the docs. Runs on the server only. Raw HTML in the source is dropped.
import { readFile } from "node:fs/promises";
import path from "node:path";
import GithubSlugger from "github-slugger";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Node = any;

export interface Heading { id: string; text: string; depth: number }
/** A searchable piece of a page: the intro (no id) or one heading with what follows it. */
export interface Chunk { id: string; heading: string; text: string }

const textOf = (n: Node): string => (n.type === "text" ? n.value : (n.children ?? []).map(textOf).join(""));
const el = (tagName: string, properties: object, children: Node[] = []) => ({ type: "element", tagName, properties, children });
const text = (value: string) => ({ type: "text", value });

function each(node: Node, fn: (child: Node, index: number, parent: Node) => void) {
  (node.children ?? []).forEach((child: Node, i: number) => {
    each(child, fn);
    fn(child, i, node);
  });
}

/** [[J]] becomes <kbd>J</kbd>. */
function keys(node: Node) {
  if (!node.children) return;
  node.children = node.children.flatMap((child: Node) => {
    if (child.type !== "text") {
      keys(child);
      return [child];
    }
    return child.value
      .split(/\[\[([^[\]\n]+|\[|\])\]\]/)
      .map((part: string, i: number) =>
        i % 2 ? { type: "emphasis", data: { hName: "kbd" }, children: [text(part)] } : text(part),
      )
      .filter((n: Node) => n.value !== "");
  });
}

const LANGUAGES: Record<string, string> = { bash: "Terminal", bat: "Command Prompt", json: "JSON" };

const CALLOUTS: Record<string, string> = { NOTE: "Note", TIP: "Tip", IMPORTANT: "Important", WARNING: "Warning", CAUTION: "Caution" };

/** GitHub's `> [!NOTE]` blockquotes become callouts. */
function callouts(tree: Node) {
  each(tree, (node) => {
    if (node.type !== "blockquote") return;
    const para = node.children[0];
    const first = para?.type === "paragraph" ? para.children[0] : undefined;
    const match = first?.type === "text" && /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/.exec(first.value);
    if (!match) return;
    first.value = first.value.slice(match[0].length);
    if (!first.value) para.children.shift();
    if (para.children[0]?.type === "break") para.children.shift();
    if (!para.children.length) node.children.shift();
    node.children.unshift({
      type: "paragraph",
      data: { hProperties: { className: ["callout-title"] } },
      children: [text(CALLOUTS[match[1]])],
    });
    node.data = { hName: "div", hProperties: { className: ["callout", `callout-${match[1].toLowerCase()}`], role: "note" } };
  });
}

/** Relative links to .md files and bare image names resolve to their public URLs. */
function urls(tree: Node, project: string, section: string) {
  each(tree, (node) => {
    if (node.type !== "link" && node.type !== "image" && node.type !== "definition") return;
    const url: string = node.url;
    if (/^([a-z]+:|\/|#)/i.test(url)) return;
    if (node.type === "image") {
      node.url = `/docs/${project}/${url.replace(/^(\.\.?\/)+/, "")}`;
    } else if (/\.md(#|$)/.test(url)) {
      const to = new URL(url, `http://x/docs/${project}/${section}/`);
      node.url = to.pathname.replace(/\.md$/, "") + to.hash;
    }
  });
}

/** Width and height of a WebP file, from its header. */
export function webpSize(b: Buffer): { width: number; height: number } {
  const kind = b.toString("latin1", 0, 4) === "RIFF" ? b.toString("latin1", 12, 16) : "";
  if (kind === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  if (kind === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
  }
  if (kind === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  throw new Error("Not a WebP file");
}

/** With its size known, the browser keeps room for a picture before it has loaded and the text does not jump. */
async function sizes(tree: Node) {
  const images: Node[] = [];
  each(tree, (node) => {
    if (node.tagName === "img" && /^\/docs\/.+\.webp$/.test(node.properties.src)) images.push(node);
  });
  await Promise.all(
    images.map(async ({ properties }) => {
      Object.assign(properties, webpSize(await readFile(path.join(process.cwd(), "public", properties.src))));
    }),
  );
}

export async function renderMarkdown(source: string, project: string, section: string) {
  const headings: Heading[] = [];
  const chunks: Chunk[] = [{ id: "", heading: "", text: "" }];

  const remarkDocs = () => (tree: Node) => {
    callouts(tree);
    keys(tree);
    urls(tree, project, section);
  };

  const rehypeDocs = () => async (tree: Node) => {
    await sizes(tree);
    const slugger = new GithubSlugger();
    for (const node of tree.children) {
      const depth = node.type === "element" && /^h[2-4]$/.test(node.tagName) ? Number(node.tagName[1]) : 0;
      const value = textOf(node).replace(/\s+/g, " ").trim();
      if (depth) {
        const id = slugger.slug(value);
        node.properties.id = id;
        node.children.push(el("a", { href: `#${id}`, className: ["anchor"], ariaLabel: `Link to ${value}` }, [text("#")]));
        if (depth < 4) headings.push({ id, text: value, depth });
        chunks.push({ id, heading: value, text: "" });
      } else if (value) {
        chunks[chunks.length - 1].text += value + " ";
      }
    }
    each(tree, (node, i, parent) => {
      if (node.type !== "element") return;
      if (node.tagName === "table") {
        parent.children[i] = el("div", { className: ["table-wrap"], tabIndex: 0, role: "region", ariaLabel: "Table" }, [node]);
      } else if (node.tagName === "pre") {
        node.properties.tabIndex = 0;
        const language = String(node.children[0]?.properties?.className?.[0] ?? "").replace("language-", "");
        parent.children[i] = el("div", { className: ["code"] }, [
          el("p", { className: ["code-title"] }, [text(LANGUAGES[language] ?? "Text")]),
          node,
          el("button", { type: "button", className: ["copy"], ariaLabel: "Copy code" }, [text("Copy")]),
        ]);
      } else if (node.tagName === "img") {
        node.properties.loading = "lazy";
        const caption = node.properties.title;
        delete node.properties.title;
        // A paragraph that holds only a picture becomes a figure
        if (parent.tagName === "p" && parent.children.length === 1) {
          parent.tagName = "figure";
          if (caption) parent.children.push(el("figcaption", {}, [text(caption)]));
        }
      }
    });
  };

  const html = String(
    await unified().use(remarkParse).use(remarkGfm).use(remarkDocs).use(remarkRehype).use(rehypeDocs).use(rehypeStringify).process(source),
  );
  return { html, headings, chunks };
}
