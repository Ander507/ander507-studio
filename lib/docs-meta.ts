import type { Metadata } from "next";
import { SITE } from "@/lib/profile";

export function docsMetadata(title: string, description: string, url: string, type: "website" | "article" = "article"): Metadata {
  // A page-level openGraph replaces the inherited one, so the site's share image is named again.
  const images = ["/opengraph-image"];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, title, description, url: SITE + url, siteName: "Ander507.dev", locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function breadcrumbLd(crumbs: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE + c.url })),
  };
}
