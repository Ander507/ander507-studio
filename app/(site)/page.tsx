import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, homeLd } from "@/components/JsonLd";
import { age } from "@/lib/age";
import Featured from "@/components/Featured";
import { ImageIcon } from "lucide-react";
import Shot from "@/components/Shot";
import { SORTED, SOCIALS, thumbOf, type Project } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Ander507.dev — Windows Tools, Web Apps & Minecraft Mods" },
  alternates: { canonical: "/" },
};

const featuredSlugs = ["portsentinel", "snipclip", "ztionix-os"];
const featured = featuredSlugs.map((slug) => SORTED.find((p) => p.slug === slug)!);
const archive = SORTED.filter((p) => !featuredSlugs.includes(p.slug));

function projectRows(projects: Project[], large = false) {
  return projects.map((p) => {
    const thumb = thumbOf(p);
    // OmniTab's thumbnail crops a small dialog out of a wide screenshot.
    const sizes = p.slug === "omnitab" ? "(max-width: 759px) 360px, 960px"
      : large ? "(max-width: 639px) 82vw, 300px" : "(max-width: 759px) 72px, 300px";
    return (
      <li key={p.slug}>
        <Link className="entry" href={`/projects/${p.slug}`}>
          <span className="entry-year">{p.year}</span>
          <h3>{p.title}</h3>
          <span className="entry-desc">{p.description}</span>
          {thumb && (
            <span className="entry-thumb">
              <Shot src={thumb.src} alt="" sizes={sizes} />
            </span>
          )}
          {thumb && <ImageIcon className="preview-icon" size={16} aria-hidden="true" />}
        </Link>
      </li>
    );
  });
}

export default function Home() {
  return (
    <main id="main" className="page home">
      <JsonLd data={homeLd([...featured, ...archive])} />
      <header className="intro">
        <h1>Hi, I’m Anders<span>.</span></h1>
        <p>I’m {age()}, an HTX student building Windows tools, web apps and Minecraft mods.</p>
        <div className="socials">
          {SOCIALS.slice(0, 3).map(({ label, href }) => (
            <a key={href} className="inline-link" href={href} rel="me">{label}</a>
          ))}
        </div>
      </header>
      <Featured names={featured.map((p) => p.title)}>{projectRows(featured, true)}</Featured>
      <section className="work">
        <h2>More projects</h2>
        <ul>{projectRows(archive)}</ul>
      </section>
    </main>
  );
}
