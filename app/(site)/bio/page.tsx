import type { Metadata } from "next";
import Link from "next/link";
import { age } from "@/lib/age";
import { JsonLd, bioLd } from "@/components/JsonLd";
import { PROFILE, SITE } from "@/lib/profile";
import { BIO_LINKS as links, PROFILE_URLS } from "@/lib/content";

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
      <span className="row-label">{label}</span>
      <span className="desc">{handle}</span>
    </>
  );
  return (
    <li>
      {internal ? (
        <Link href={href} className="row row--split">
          {inner}
        </Link>
      ) : (
        <a href={href} className="row row--split" target="_blank" rel={profile ? "me noopener" : "noopener"}>
          {inner}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </li>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="split">
      <h2 id={id}>{title}</h2>
      <ul className="rows">{children}</ul>
    </section>
  );
}

export default function BioPage() {
  return (
    <main id="main">
      <JsonLd data={bioLd()} />
      <header className="hero hero--page">
        <h1>Who is Ander507?</h1>
        <p className="lede">
          I’m Anders, a software developer in Denmark. I’m {age()}, I go by Ander507 online, and I study at HTX, a
          Danish high school focused on technology.
          This is my <Link className="inline-link" href="/">official portfolio</Link>.
        </p>
        <p className="lede">
          I built <Link className="inline-link" href="/projects/snipclip">SnipClip</Link> to save clipboard history on Windows,
          {" "}<Link className="inline-link" href="/projects/zlib">zlib.lol</Link> to share files that delete themselves,
          and <Link className="inline-link" href="/projects/packetspy">PacketSpy</Link> to inspect Minecraft network packets in a browser.
        </p>
      </header>

        <Section id="bio-find" title="Find me">
          {links.filter((l) => l.group === "socials").map((l) => <Row key={l.label} {...l} />)}
        </Section>
        <Section id="bio-made" title="Things I’ve made">
          {links.filter((l) => l.group === "work").map((l) => <Row key={l.label} {...l} />)}
        </Section>
    </main>
  );
}
