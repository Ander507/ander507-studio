import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, homeLd } from "@/components/JsonLd";
import { age } from "@/lib/age";
import Shot from "@/components/Shot";
import { DISCORD_HREF, SORTED, byYear, contextOf, kindOf, thumbOf } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Ander507.dev — Web Apps, Minecraft Mods & Projects" },
  alternates: { canonical: "/" },
};

/** A project name inside the letter. On a wide screen with a mouse, hovering or focusing it shows a glimpse of the project. */
function P({ slug }: { slug: string }) {
  const p = SORTED.find((x) => x.slug === slug)!;
  const thumb = thumbOf(p);
  return (
    <Link href={`/projects/${p.slug}`} className="name-link">
      {p.title}
      {thumb && (
        <span className="peek" aria-hidden="true">
          <Shot src={thumb.src} alt="" sizes="260px" />
        </span>
      )}
    </Link>
  );
}

export default function Home() {
  return (
    <main id="main" className="page">
      <JsonLd data={homeLd()} />

      <section className="letter" aria-labelledby="hello">
        <h1 id="hello" className="hello">
          Hi, I&rsquo;m Anders.
        </h1>
        <p>
          I&rsquo;m {age()}, I go to HTX, and I build software in my free time: Windows utilities, web apps, Minecraft
          mods, and the odd experiment.
        </p>
        <p>
          Lately that&rsquo;s been <P slug="portsentinel" />, which tells you when something new starts listening on
          a port; <P slug="snipclip" />, a clipboard history and screen snipper; and <P slug="ztionix-os" />, a fake
          desktop that runs in a browser tab. Before that, <P slug="zlib" />, <P slug="packetspy" /> and a Minecraft
          modpack called <P slug="catzycraft" />.
        </p>
        <p>
          Everything is below, newest first, mostly built with a White Monster nearby. If you want to say hi,{" "}
          <Link className="inline-link" href="/contact">
            write to me
          </Link>{" "}
          or find me on{" "}
          <a className="inline-link" href={DISCORD_HREF} target="_blank" rel="me noopener">
            Discord
          </a>
          .
        </p>
        <p className="sign">— Anders, Ander507 most places online</p>
      </section>

      <section id="work" className="work" aria-labelledby="work-title">
        <h2 id="work-title" className="work-title">
          Everything, newest first
        </h2>
        {byYear().map((g) => (
          <section key={g.year} className="year" aria-labelledby={`y-${g.year}`}>
            <h3 id={`y-${g.year}`} className="year-num">
              {g.year}
            </h3>
            <ol className="entries">
              {g.projects.map((p) => {
                const thumb = thumbOf(p);
                const context = contextOf(p);
                return (
                  <li key={p.slug} className="entry">
                    <div className="entry-text">
                      <h4 className="entry-title">
                        <Link href={`/projects/${p.slug}`} className="stretch-link">
                          {p.title}
                        </Link>
                      </h4>
                      <p className="entry-kind">
                        {kindOf(p)}
                        {context && `, made for ${context}`}
                      </p>
                      <p className="entry-desc">{p.description}</p>
                    </div>
                    {thumb && (
                      <div className="entry-thumb">
                        <Shot src={thumb.src} alt="" sizes="(min-width: 640px) 180px, 96px" />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </section>
    </main>
  );
}
