import type { Metadata } from "next";
import Link from "next/link";
import { DISCORD_HREF } from "@/lib/content";
import ContactForm from "./ContactForm";

const DESCRIPTION =
  "Write to Anders (Ander507) about a project, a question or a bug. Paid work is possible, depending on the job and the price.";

export const metadata: Metadata = {
  title: { absolute: "Contact — Ander507.dev" },
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "https://www.ander507.dev/contact",
    title: "Contact — Ander507.dev",
    description: DESCRIPTION,
    siteName: "Ander507.dev",
  },
  twitter: { card: "summary", title: "Contact — Ander507.dev", description: DESCRIPTION },
};

export default function ContactPage() {
  return (
    <main id="main" className="contact">
      <header className="hero hero--page">
        <h1>Get in touch</h1>
        <p className="lede">
          Ask me anything about my projects. I sometimes take on paid work too, depending on the job and the price. Tell me
          what you need and what your budget is.
        </p>
        <p className="side-note">
          Things I’ve made that you can try: <Link className="inline-link" href="/projects/aurawatch">AuraWatch</Link> and{" "}
          <Link className="inline-link" href="/projects/zlib">zlib.lol</Link> are web apps,{" "}
          <Link className="inline-link" href="/projects/packetspy">PacketSpy</Link> and{" "}
          <Link className="inline-link" href="/projects/chalkline">Chalkline</Link> are Minecraft mods.
        </p>
        <p className="side-note">
          Prefer Discord?{" "}
          <a className="inline-link" href={DISCORD_HREF} target="_blank" rel="noopener noreferrer">
            Message me there
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      </header>

      <div className="body">
        <ContactForm />
      </div>
    </main>
  );
}
