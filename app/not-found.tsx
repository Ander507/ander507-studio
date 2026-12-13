import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <main id="main" className="page lost">
        <p className="lost-code">404</p>
        <h1 className="lost-title">Nothing here.</h1>
        <p className="lost-line">
          This page doesn&rsquo;t exist, or it moved. Everything I&rsquo;ve made is on the{" "}
          <Link className="inline-link" href="/">
            front page
          </Link>
          .
        </p>
      </main>
    </SiteShell>
  );
}
