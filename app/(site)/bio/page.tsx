import type { Metadata } from "next";
import Link from "next/link";
import { age } from "@/lib/age";
import { BIO_LINKS as links, SORTED } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "@Ander507 — Links" },
  description: "Links and socials for Ander507: Instagram, GitHub, Twitch, Discord, Ko-fi, and the things I've made.",
  alternates: { canonical: "/bio" },
  openGraph: {
    title: "@Ander507 — Links",
    description: "Links and socials for Ander507: Instagram, GitHub, Twitch, Discord, Ko-fi, and the things I've made.",
    url: "https://www.ander507.dev/bio",
    type: "profile",
  },
};

function Row({ label, handle, href }: { label: string; handle: string; href: string }) {
  const internal = href.startsWith("/");
  const inner = (
    <>
      <span className="toc-label">{label}</span>
      <span className="toc-dots" aria-hidden="true" />
      <span className="toc-handle">{handle}</span>
    </>
  );
  return (
    <li>
      {internal ? (
        <Link href={href} className="toc-row">
          {inner}
        </Link>
      ) : (
        <a href={href} className="toc-row" target="_blank" rel="me noopener">
          {inner}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </li>
  );
}

export default function BioPage() {
  return (
    <main id="main" className="page bio">
      <header className="bio-head">
        <h1 className="bio-name">Ander507</h1>
        <p className="bio-line">
          Anders, {age()}. I make Windows utilities, web apps and Minecraft mods in my free time.
        </p>
      </header>

      <section aria-labelledby="bio-find" className="bio-sec">
        <h2 id="bio-find" className="bio-h">
          Find me
        </h2>
        <ul className="toc">
          {links
            .filter((l) => l.group === "socials")
            .map((l) => (
              <Row key={l.label} {...l} />
            ))}
        </ul>
      </section>

      <section aria-labelledby="bio-made" className="bio-sec">
        <h2 id="bio-made" className="bio-h">
          Things I&rsquo;ve made
        </h2>
        <ul className="toc">
          {links
            .filter((l) => l.group === "work")
            .map((l) => (
              <Row key={l.label} {...l} />
            ))}
        </ul>
      </section>

      <section aria-labelledby="bio-lately" className="bio-sec">
        <h2 id="bio-lately" className="bio-h">
          Lately
        </h2>
        <ul className="toc">
          {SORTED.slice(0, 3).map((p) => (
            <Row key={p.slug} label={p.title} handle={p.year} href={`/projects/${p.slug}`} />
          ))}
        </ul>
      </section>
    </main>
  );
}
