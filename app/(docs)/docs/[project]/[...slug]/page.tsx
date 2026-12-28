import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyCode from "@/components/docs/CopyCode";
import Frame from "@/components/docs/Frame";
import Toc from "@/components/docs/Toc";
import { JsonLd } from "@/components/JsonLd";
import { getProjects } from "@/lib/docs";
import { breadcrumbLd, docsMetadata } from "@/lib/docs-meta";
import { renderMarkdown } from "@/lib/markdown";

type Params = { params: Promise<{ project: string; slug: string[] }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).flatMap((p) => p.pages.map((d) => ({ project: p.slug, slug: [d.section, d.page] })));
}

async function find(params: Params["params"]) {
  const { project: slug, slug: rest } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  const index = project?.pages.findIndex((p) => p.url === `/docs/${slug}/${rest.join("/")}`) ?? -1;
  if (!project || index < 0) return null;
  return { project, index, doc: project.pages[index] };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  const { project, doc } = found;
  return docsMetadata(`${doc.title} · ${project.name} docs`, doc.description, doc.url);
}

export default async function DocPageView({ params }: Params) {
  const found = await find(params);
  if (!found) notFound();
  const { project, doc, index } = found;
  const { html, headings } = await renderMarkdown(doc.body, doc.project, doc.section);
  const prev = project.pages[index - 1];
  const next = project.pages[index + 1];
  const sectionUrl = `${project.url}#${doc.section}`;

  return (
    <Frame
      project={project}
      aside={
        headings.length > 1 && (
          <nav className="toc" aria-labelledby="toc-title">
            <p id="toc-title">On this page</p>
            <Toc headings={headings} />
          </nav>
        )
      }
    >
      <JsonLd
        data={breadcrumbLd([
          { name: "Docs", url: "/docs" },
          { name: project.name, url: project.url },
          { name: doc.sectionTitle, url: sectionUrl },
          { name: doc.title, url: doc.url },
        ])}
      />
      <nav aria-label="Breadcrumb" className="crumbs">
        <ol>
          <li><Link href="/docs">Docs</Link></li>
          <li><Link href={project.url}>{project.name}</Link></li>
          <li><Link href={sectionUrl}>{doc.sectionTitle}</Link></li>
          <li aria-current="page">{doc.title}</li>
        </ol>
      </nav>
      <article>
        <h1 className="doc-title">{doc.title}</h1>
        <p className="doc-desc">{doc.description}</p>
        {doc.since && <p className="doc-since">Since version {doc.since}</p>}
        {headings.length > 1 && (
          <details className="toc-inline">
            <summary>On this page</summary>
            <ul>
              {headings.map((h) => (
                <li key={h.id} className={h.depth > 2 ? "toc-sub" : undefined}>
                  <a href={`#${h.id}`}>{h.text}</a>
                </li>
              ))}
            </ul>
          </details>
        )}
        <div className="doc-body" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      <CopyCode />
      <p className="doc-edit">
        <a href={doc.editUrl}>Edit this page</a>
      </p>
      {(prev || next) && (
        <nav className="doc-pager" aria-label="Previous and next page">
          {prev && (
            <Link href={prev.url} className="pager-prev">
              <span>Previous</span>
              <strong>{prev.title}</strong>
            </Link>
          )}
          {next && (
            <Link href={next.url} className="pager-next">
              <span>Next</span>
              <strong>{next.title}</strong>
            </Link>
          )}
        </nav>
      )}
    </Frame>
  );
}
