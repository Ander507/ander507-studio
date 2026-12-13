import { age } from "@/lib/age";
import { CATEGORY_LABELS } from "@/lib/projects";
import { SOCIALS, type Project } from "@/lib/content";

const SITE = "https://ander507.dev";

export function homeLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Anders",
        alternateName: "Ander507",
        url: SITE,
        description: `${age()}-year-old developer and HTX student building web apps, Windows utilities and Minecraft mods.`,
        sameAs: SOCIALS.map((s) => s.href),
      },
      { "@type": "WebSite", name: "Ander507.dev", url: SITE },
    ],
  };
}

export function projectLd(p: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.title,
    description: p.longDescription,
    url: `${SITE}/projects/${p.slug}`,
    applicationCategory: CATEGORY_LABELS[p.category].schemaCategory,
    operatingSystem: CATEGORY_LABELS[p.category].schemaOS,
    ...(p.coverImage ? { image: `${SITE}${p.coverImage}` } : {}),
    author: { "@type": "Person", name: "Ander507", url: SITE },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
