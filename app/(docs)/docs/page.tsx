import Link from "next/link";
import SearchButton from "@/components/docs/SearchButton";
import { JsonLd } from "@/components/JsonLd";
import { getProjects } from "@/lib/docs";
import { breadcrumbLd, docsMetadata } from "@/lib/docs-meta";

export const metadata = docsMetadata(
  "Documentation",
  "Installation, usage and reference for Ander507's projects: the Minecraft mods Chalkline and PacketSpy, and SnipClip for Windows.",
  "/docs",
  "website",
);

export default async function DocsIndex() {
  const projects = await getProjects();
  return (
    <main id="main" className="doc-index">
      <JsonLd data={breadcrumbLd([{ name: "Docs", url: "/docs" }])} />
      <h1>Documentation</h1>
      <p className="doc-lede">Install my Minecraft mods and my Windows app, learn what they do and look up the settings.</p>
      <SearchButton />
      <div className="doc-projects">
        {projects.map((p) => (
          <section key={p.slug} aria-labelledby={p.slug}>
            <h2 id={p.slug}><Link href={p.url}>{p.name}</Link></h2>
            {p.status && <span className="doc-tag">{p.status}</span>}
            <p>{p.description}</p>
            <ul>
              {p.popular.map((d) => <li key={d.url}><Link href={d.url}>{d.title}</Link></li>)}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
