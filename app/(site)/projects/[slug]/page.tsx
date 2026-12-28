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
  matOf,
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
import { downloadsOf } from "@/lib/downloads";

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

function Figure({ s, group, lead, mat }: { s: ShotT; group: string; lead?: boolean; mat?: React.CSSProperties }) {
  const m = meta(s.src);
  const small = m.w < SMALL_IMAGE;
  return (
    <figure className="fig">
      <Zoom src={s.src} alt={s.alt} w={m.w} h={m.h} group={group} className="zoom">
        <span className="mat mat--full" style={mat}>
        <Shot
          src={s.src}
          alt={s.alt}
          mode="natural"
          sizes={lead ? "(max-width: 899px) 86vw, 900px" : "(max-width: 740px) 86vw, 480px"}
          priority={lead}
        />
        </span>
      </Zoom>
      <figcaption>
        {s.alt}
        {small && (
          <span> (the original is only {m.w} × {m.h})</span>
        )}
      </figcaption>
    </figure>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = SORTED.find((x) => x.slug === slug);
  if (!p) notFound();

  const downloads = await downloadsOf(p.slug);
  const [lead, ...rest] = gallery(p);
  const { prev, next } = neighbors(p.slug);
  const primary = primaryLink(p);
  const repo = repoLink(p);
  const extra = otherLinks(p);
  const context = contextOf(p);
  const icon = iconOf(p);
  const links = [primary, repo, ...extra].filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <main id="main">
      <JsonLd data={projectLd(p)} />
      <header className="hero hero--page">
        <p className="back"><Link href="/">All work</Link></p>
        <h1>
          {icon && <Image src={icon} alt="" width={56} height={56} className="proj-icon" />}
          {p.title}
        </h1>
        <p className="lede">{p.description}</p>
        <ul className="links" aria-label="Project links">
          {links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <li key={l.href + l.label}>
                <a
                  className={l === primary ? "button" : undefined}
                  href={l.href}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  {l === repo ? "Source on GitHub" : l === primary ? shortLabel(l) : l.label}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            );
          })}
        </ul>
        {downloads && <p className="downloads">{downloads}</p>}
      </header>

      {lead && <Figure s={lead} group={p.slug} mat={matOf(p)} lead />}

      <div className="article">
        <div>
          <p className="prose">{p.longDescription}</p>
        <section aria-labelledby="what">
          <h2 id="what">What it does</h2>
          <ul className="rows features">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        {p.notes && (
          <section aria-labelledby="notes">
            <h2 id="notes">Good to know</h2>
            <div className="notes">
              {p.notes.map((n) => (
                <div key={n.title}>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        </div>
        <section aria-labelledby="details">
          <h2 id="details">Details</h2>
          <dl className="rows details">
            <div>
              <dt>Developer</dt>
              <dd><Link className="inline-link" href="/bio">Anders (Ander507)</Link></dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{kindOf(p)}</dd>
            </div>
            {p.worksWith && (
              <div>
                <dt>Works with</dt>
                <dd>{p.worksWith}</dd>
              </div>
            )}
            {p.price && (
              <div>
                <dt>Price</dt>
                <dd>{p.price}</dd>
              </div>
            )}
            {p.license && (
              <div>
                <dt>License</dt>
                <dd>{p.license}</dd>
              </div>
            )}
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
        </section>

      </div>

      {rest.length > 0 && (
        <section aria-labelledby="more-shots">
          <h2 id="more-shots">More screenshots</h2>
          <p className="side-note">Open a picture to see it bigger.</p>
          <div className="grid shots">
            {rest.map((s) => (
              <Figure key={s.src} s={s} group={p.slug} mat={matOf(p)} />
            ))}
          </div>
        </section>
      )}

      <nav className="pager" aria-label="Other projects">
        <Link href={`/projects/${prev.slug}`}><span>Previous</span> {prev.title}</Link>
        <Link href={`/projects/${next.slug}`}><span>Next</span> {next.title}</Link>
      </nav>
    </main>
  );
}
