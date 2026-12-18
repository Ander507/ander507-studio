import { age } from "@/lib/age";
import { CATEGORY_LABELS } from "@/lib/projects";
import { SOCIALS, type Project } from "@/lib/content";

const SITE = "https://www.ander507.dev";

const person = {
  "@type": "Person",
  "@id": SITE + "/#anders",
  name: "Anders",
  alternateName: "Ander507",
  url: SITE + "/",
};

export function homeLd(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...person,
        description: `${age()}-year-old developer and HTX student building web apps, Windows utilities and Minecraft mods.`,
        sameAs: SOCIALS.filter((s) => s.label !== "Discord").map((s) => s.href),
      },
      {
        "@type": "WebSite",
        name: "Ander507.dev",
        url: SITE + "/",
        publisher: { "@id": person["@id"] },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        name: "Projects by Ander507",
        itemListElement: projects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: p.title,
          url: SITE + "/projects/" + p.slug,
          description: p.description,
        })),
      },
    ],
  };
}

export function projectLd(p: Project) {
  const platform = CATEGORY_LABELS[p.slug === "snipclip" ? "desktop" : p.category];
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.title,
    description: p.longDescription,
    url: `${SITE}/projects/${p.slug}`,
    applicationCategory: platform.schemaCategory,
    operatingSystem: platform.schemaOS,
    ...(p.coverImage ? { image: `${SITE}${p.coverImage}` } : {}),
    author: person,
    featureList: p.features,
    sameAs: new URL(p.href, SITE).href,
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
