import type { Metadata } from "next";
import Script from "next/script";
import { DISCORD_HREF } from "@/lib/content";
import ContactForm from "./ContactForm";

const DESCRIPTION =
  "Hire Ander507.dev for websites, web apps, and custom tools. Send a short project brief and get a quick reply.";

export const metadata: Metadata = {
  title: { absolute: "Hire me — Ander507.dev" },
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "https://www.ander507.dev/contact",
    title: "Hire me — Ander507.dev",
    description: DESCRIPTION,
    siteName: "Ander507.dev",
  },
  twitter: { card: "summary", title: "Hire me — Ander507.dev", description: DESCRIPTION },
};

export default function ContactPage() {
  return (
    <main id="main" className="page contact">
      <header className="contact-head">
        <h1 className="contact-title">Let&rsquo;s work together.</h1>
        <p className="contact-lede">
          I build fast, clean websites and small web apps. Send a short brief and I&rsquo;ll reply with next steps.
        </p>
      </header>

      <aside className="notes contact-notes" aria-label="What to include">
        <dl>
          <div>
            <dt>What you need</dt>
            <dd>Pages or features, links, and any examples you like.</dd>
          </div>
          <div>
            <dt>Timeline and budget</dt>
            <dd>Even a rough range helps me propose the right scope.</dd>
          </div>
        </dl>
      </aside>

      <ContactForm />

      <p className="contact-alt">
        Prefer Discord?{" "}
        <a className="inline-link" href={DISCORD_HREF} target="_blank" rel="noopener noreferrer">
          Message me there
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>

      {/* Vercel Web Analytics, as on the old static contact page. Only exists on Vercel. */}
      {process.env.VERCEL && (
        <>
          <Script id="va-queue" strategy="afterInteractive">
            {"window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };"}
          </Script>
          <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
        </>
      )}
    </main>
  );
}
