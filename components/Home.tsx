import Link from "next/link";
import Clock from "@/components/Clock";
import { JsonLd, homeLd } from "@/components/JsonLd";
import Shot from "@/components/Shot";
import Socials from "@/components/Socials";
import { SORTED, cardOf, kindOf, matOf } from "@/lib/content";
import { downloadsOf } from "@/lib/downloads";
import { directionOf, isLatin, type Greeting } from "@/lib/greeting";

const selectedSlugs = ["chalkline", "packetspy", "snipclip", "aurawatch"];
const selected = selectedSlugs.map((slug) => SORTED.find((p) => p.slug === slug)!);
const archive = SORTED.filter((p) => !selectedSlugs.includes(p.slug));

export default async function Home({ greeting }: { greeting?: Greeting }) {
  const packetspyDownloads = await downloadsOf("packetspy");
  return (
    <main id="main">
      <JsonLd data={homeLd([...selected, ...archive])} />
      <header className="hero">
        <h1>
          {greeting ? <span lang={greeting.lang} dir={directionOf(greeting)} className={isLatin(greeting) ? undefined : "script"}>{greeting.word}</span> : "Hi"}, I’m Anders<span className="dot">.</span>
        </h1>
        <p className="lede">
          I’m a developer and student in Denmark. I build Windows tools, web apps and Minecraft mods.
        </p>
        <div className="hero-foot">
          <Link className="button" href="/contact" prefetch={false}>Write to me</Link>
          <Socials />
          <Clock />
        </div>
      </header>

      <section aria-labelledby="work">
        <h2 id="work">Selected work</h2>
        <ul className="grid">
          {selected.map((p, i) => {
            return (
              <li key={p.slug}>
                <Link className="card" href={`/projects/${p.slug}`}>
                  <span className="mat" style={matOf(p)}>
                    <Shot src={cardOf(p)!} alt="" mode="natural" sizes="(max-width: 740px) 86vw, 500px" priority={i < 2} />
                  </span>
                  <h3>{p.title}</h3>
                  <span className="desc">{p.description}</span>
                  {p.slug === "packetspy" && packetspyDownloads && <span className="downloads">{packetspyDownloads}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="more">
        <h2 id="more">More projects</h2>
        <ul className="rows">
          {archive.map((p) => (
            <li key={p.slug}>
              <Link className="row" href={`/projects/${p.slug}`}>
                <h3>{p.title}</h3>
                <span className="desc">{p.description}</span>
                <span className="kind">{kindOf(p)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about" className="split">
        <h2 id="about">About me</h2>
        <div className="text">
          <p>
            I go by Ander507 online. I like building tools for the little things I do every day, like copying text out of
            a screenshot or finding what’s listening on a port.
          </p>
          <p>
            In Minecraft, that turned into <Link className="inline-link" href="/projects/chalkline">Chalkline</Link>, a mod
            I made to plan redstone traps.
          </p>
          <p><Link className="inline-link" href="/bio">More about me</Link></p>
        </div>
      </section>

      <section aria-labelledby="touch" className="split">
        <h2 id="touch">Get in touch</h2>
        <div className="text">
          <p>Got a question, an idea or a bug in one of my projects? Tell me about it. I sometimes take on paid work too,
            depending on the job and the price.</p>
          <p><Link className="button" href="/contact" prefetch={false}>Write to me</Link></p>
        </div>
      </section>
    </main>
  );
}
