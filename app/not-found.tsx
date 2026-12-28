import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { SORTED } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <main id="main">
        <div className="hero hero--page">
          <h1>Page not found</h1>
          <p className="lede">This page doesn&rsquo;t exist, or it moved. These are my newest projects.</p>
          <ul className="links">
            <li><Link href="/">See all my work</Link></li>
          </ul>
        </div>
        <div className="body">
          <ul className="rows">
            {SORTED.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link className="row" href={`/projects/${p.slug}`}>
                  <h2>{p.title}</h2>
                  <span className="desc">{p.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </SiteShell>
  );
}
