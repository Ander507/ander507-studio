// Reads content/docs: one folder per project with config.json and <section>/<page>.md files.
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

const ROOT = path.join(process.cwd(), "content", "docs");
const SITE_REPO = "https://github.com/Ander507/ander507-studio";
const SITE_BRANCH = "main";

interface Config {
  name: string;
  tagline: string;
  description: string;
  /** the page to download it from, linked on the project's first docs page */
  download?: { label: string; href: string };
  /** left out until the repository is public */
  repo?: string;
  /** shown beside the version, for something that is not released */
  status?: string;
  /** pages to point at first, as section/page */
  start: string[];
  image?: { src: string; alt: string; width: number; height: number };
  /** position among the projects */
  order: number;
  /** newest first; the first one is what these pages describe */
  versions: string[];
  sections: { id: string; title: string }[];
}

export interface DocPage {
  project: string;
  section: string;
  sectionTitle: string;
  page: string;
  url: string;
  title: string;
  description: string;
  order: number;
  since?: string;
  /** a name from components/docs/Cards.tsx */
  icon?: string;
  body: string;
  editUrl: string;
}

export interface DocProject extends Config {
  slug: string;
  url: string;
  version: string;
  groups: { id: string; title: string; pages: DocPage[] }[];
  /** all pages in reading order */
  pages: DocPage[];
  /** the pages named in start */
  popular: DocPage[];
}

async function loadProject(slug: string): Promise<DocProject> {
  const dir = path.join(ROOT, slug);
  const config = JSON.parse(await readFile(path.join(dir, "config.json"), "utf8")) as Config;

  const folders = (await readdir(dir, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);
  const unknown = folders.filter((f) => !config.sections.some((s) => s.id === f));
  if (unknown.length) throw new Error(`content/docs/${slug}: add ${unknown.join(", ")} to "sections" in config.json`);

  const groups = await Promise.all(
    config.sections.map(async ({ id, title }) => {
      const sectionDir = path.join(dir, id);
      const files = existsSync(sectionDir) ? (await readdir(sectionDir)).filter((f) => f.endsWith(".md")) : [];
      const pages = await Promise.all(
        files.map(async (file): Promise<DocPage> => {
          const { data, content } = matter(await readFile(path.join(sectionDir, file), "utf8"));
          const name = file.slice(0, -3);
          for (const key of ["title", "description", "order"]) {
            if (data[key] === undefined) throw new Error(`content/docs/${slug}/${id}/${file}: front matter needs "${key}"`);
          }
          return {
            project: slug,
            section: id,
            sectionTitle: title,
            page: name,
            url: `/docs/${slug}/${id}/${name}`,
            title: String(data.title),
            description: String(data.description),
            order: Number(data.order),
            since: data.since === undefined ? undefined : String(data.since),
            icon: data.icon,
            body: content,
            editUrl: `${SITE_REPO}/edit/${SITE_BRANCH}/content/docs/${slug}/${id}/${file}`,
          };
        }),
      );
      return { id, title, pages: pages.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title)) };
    }),
  );

  const filled = groups.filter((g) => g.pages.length);
  const pages = filled.flatMap((g) => g.pages);
  return {
    ...config,
    slug,
    url: `/docs/${slug}`,
    version: config.versions[0],
    groups: filled,
    pages,
    popular: config.start.map((id) => {
      const page = pages.find((p) => p.url === `/docs/${slug}/${id}`);
      if (!page) throw new Error(`content/docs/${slug}: "start" names ${id}, which does not exist`);
      return page;
    }),
  };
}

export const getProjects = cache(async (): Promise<DocProject[]> => {
  const slugs = (await readdir(ROOT, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name);
  return (await Promise.all(slugs.map(loadProject))).sort((a, b) => a.order - b.order);
});
