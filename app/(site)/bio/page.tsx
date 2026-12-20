import type { Metadata } from "next";
import Link from "next/link";
import { age } from "@/lib/age";
import { JsonLd, bioLd } from "@/components/JsonLd";
import { PROFILE, SITE } from "@/lib/profile";
import { BIO_LINKS as links, PROFILE_URLS, SORTED } from "@/lib/content";

const title = "Who is Ander507? Anders, projects and social profiles";

export const metadata: Metadata = {
  title: { absolute: title },
  description: PROFILE,
  alternates: { canonical: "/bio" },
  openGraph: {
    title,
    description: PROFILE,
    url: SITE + "/bio",
    type: "profile",
  },
  twitter: { card: "summary_large_image", title, description: PROFILE },
};

function Row({ label, handle, href }: { label: string; handle: string; href: string }) {
  const internal = href.startsWith("/");
  const profile = PROFILE_URLS.includes(href);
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
        <a href={href} className="toc-row" target="_blank" rel={profile ? "me noopener" : "noopener"}>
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
      <JsonLd data={bioLd()} />
      <header className="bio-head">
        <h1 className="bio-name">Who is Ander507?</h1>
        <p className="bio-line">
          I’m Anders, a software developer and HTX student. I’m {age()} and I go by Ander507 online.
          This is my <Link className="inline-link" href="/">official portfolio</Link>.
        </p>
        <p className="bio-line">
          I built <Link className="inline-link" href="/projects/snipclip">SnipClip</Link> to save clipboard history on Windows,
          {" "}<Link className="inline-link" href="/projects/zlib">zlib.lol</Link> to share files that expire after one read,
          and <Link className="inline-link" href="/projects/packetspy">PacketSpy</Link> to inspect Minecraft network packets in a browser.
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
