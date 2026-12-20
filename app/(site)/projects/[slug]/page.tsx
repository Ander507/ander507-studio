import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  SMALL_IMAGE,
  SORTED,
  contextOf,
  gallery,
  iconOf,
  kindOf,
  meta,
  neighbors,
  otherLinks,
  primaryLink,
  repoLink,
  shortLabel,
  tagsLabel,
  type Shot as ShotT,
} from "@/lib/content";
import { JsonLd, projectLd } from "@/components/JsonLd";
import { SITE } from "@/lib/profile";
import { Zoom } from "@/components/Lightbox";
import Shot from "@/components/Shot";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SORTED.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = SORTED.find((x) => x.slug === slug);
  if (!p) return { title: "Project not found" };
  const title = `${p.title} — ${p.subtitle}`;
  const description = `${p.title} — ${p.subtitle} by Ander507. ${p.description}`;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(p.coverImage ? { images: [p.coverImage] } : {}),
    },
    openGraph: {
      title,
      description,
      url: `${SITE}/projects/${p.slug}`,
      type: "website",
      ...(p.coverImage ? { images: [{ url: p.coverImage, alt: `${p.title} cover` }] } : {}),
    },
  };
}

function Figure({ s, group, lead }: { s: ShotT; group: string; lead?: boolean }) {
  const m = meta(s.src);
  const small = m.w < SMALL_IMAGE;
  return (
    <figure className={`fig ${lead ? "fig--lead" : ""} ${small ? "fig--small" : ""}`}>
      <Zoom src={s.src} alt={s.alt} w={m.w} h={m.h} group={group} className="zoom">
        <Shot
          src={s.src}
          alt={s.alt}
          mode="natural"
          sizes={lead ? "(min-width: 1024px) 900px, 100vw" : "(min-width: 768px) 420px, 100vw"}
          priority={lead}
        />
      </Zoom>
      <figcaption>
        {s.alt}
        {small && (
          <span className="fig-note">
            {" "}
            — the original is only {m.w} × {m.h}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = SORTED.find((x) => x.slug === slug);
  if (!p) notFound();

  const [lead, ...rest] = gallery(p);
  const { prev, next } = neighbors(p.slug);
  const primary = primaryLink(p);
  const repo = repoLink(p);
  const extra = otherLinks(p);
  const context = contextOf(p);
  const icon = iconOf(p);
  const links = [primary, repo, ...extra].filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <main id="main" className="page article">
      <JsonLd data={projectLd(p)} />
      <p className="back">
        <Link href="/#work">← All work</Link>
      </p>

      <header className="proj-head">
        <p className="proj-kicker">
          {kindOf(p)}, {p.year}
          {context && ` — made for ${context}`}
        </p>
        <h1 className="proj-title">
          {icon && <Image src={icon} alt="" width={56} height={56} className="proj-icon" />}
          {p.title}
        </h1>
        <p className="proj-dek">{p.description}</p>
        <ul className="proj-links" aria-label="Project links">
          {links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <li key={l.href + l.label}>
                <a className="inline-link" href={l.href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
                  {l === repo ? "Source on GitHub" : l === primary ? shortLabel(l) : l.label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </header>

      <aside className="notes" aria-label="Project details">
        <dl>
          <div>
            <dt>Developer</dt>
            <dd><Link className="inline-link" href="/bio">Anders (Ander507)</Link></dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{p.year}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{p.status}</dd>
          </div>
          <div>
            <dt>{tagsLabel(p)}</dt>
            <dd>{p.tags.join(", ")}</dd>
          </div>
          {context && (
            <div>
              <dt>Made for</dt>
              <dd>{context}</dd>
            </div>
          )}
        </dl>
      </aside>

      {lead && <Figure s={lead} group={p.slug} lead />}

      <div className="prose">
        <p>{p.longDescription}</p>
      </div>

      <section className="proj-sec" aria-labelledby="what">
        <h2 id="what" className="proj-h2">
          What it does
        </h2>
        <ul className="features">
          {p.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      {rest.length > 0 && (
        <section className="proj-sec" aria-labelledby="more">
          <h2 id="more" className="proj-h2">
            More screenshots
          </h2>
          <div className="gallery">
            {rest.map((s) => (
              <Figure key={s.src} s={s} group={p.slug} />
            ))}
          </div>
        </section>
      )}

      <nav className="next-up" aria-label="Other projects">
        <p className="next-up-label">Next up</p>
        <Link href={`/projects/${next.slug}`} className="next-up-link">
          {next.title} <span aria-hidden="true">→</span>
        </Link>
        <p className="next-up-kind">{kindOf(next)}</p>
        <p className="prev">
          <Link href={`/projects/${prev.slug}`}>← or back to {prev.title}</Link>
        </p>
      </nav>
    </main>
  );
}
