import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cards from "@/components/docs/Cards";
import Frame from "@/components/docs/Frame";
import { JsonLd } from "@/components/JsonLd";
import { getProjects } from "@/lib/docs";
import { breadcrumbLd, docsMetadata } from "@/lib/docs-meta";

type Params = { params: Promise<{ project: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ project: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const slug = (await params).project;
  const p = (await getProjects()).find((x) => x.slug === slug);
  if (!p) return {};
  return docsMetadata(`${p.name} documentation`, p.description, p.url, "website");
}

export default async function ProjectDocs({ params }: Params) {
  const slug = (await params).project;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <Frame project={project}>
      <JsonLd data={breadcrumbLd([{ name: "Docs", url: "/docs" }, { name: project.name, url: project.url }])} />
      <header className="doc-hero">
        <h1>{project.name}</h1>
        <p className="doc-lede">{project.description}</p>
        <p className="doc-start">
          {project.popular[0] && <Link className="button" href={project.popular[0].url}>{project.popular[0].title}</Link>}
          {project.popular[1] && <Link href={project.popular[1].url}>{project.popular[1].title}</Link>}
          {project.download && <a href={project.download.href}>{project.download.label}</a>}
          {project.repo && <a href={project.repo}>Source on GitHub</a>}
        </p>
        <p className="doc-version">Version {project.version}{project.status && <span className="doc-tag">{project.status}</span>}</p>
        <p className="doc-by">Made by <Link href="/bio">Anders (Ander507)</Link>. Questions or ideas? <Link href="/contact">Write to me</Link>.</p>
        {project.image && (
          <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(min-width: 1100px) 860px, 100vw" priority />
        )}
      </header>
      {project.groups.map((g) => (
        <section key={g.id} aria-labelledby={g.id} className="doc-group">
          <h2 id={g.id}>{g.title}</h2>
          <Cards pages={g.pages} />
        </section>
      ))}
    </Frame>
  );
}
