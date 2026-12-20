import { PROFILE, SITE, TITLE } from "@/lib/profile";
import { CATEGORY_LABELS } from "@/lib/projects";
import { PROFILE_URLS, repoLink, type Project } from "@/lib/content";

const person = {
  "@type": "Person",
  "@id": SITE + "/#anders",
  name: "Anders",
  alternateName: "Ander507",
  url: SITE + "/",
  description: PROFILE,
  sameAs: PROFILE_URLS,
};

export function bioLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: SITE + "/bio",
    mainEntity: person,
    isPartOf: { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/" },
  };
}

export function homeLd(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": SITE + "/#website",
        name: "Ander507.dev",
        url: SITE + "/",
        publisher: { "@id": person["@id"] },
        inLanguage: "en",
      },
      {
        "@type": "CollectionPage",
        name: TITLE,
        url: SITE + "/",
        isPartOf: { "@id": SITE + "/#website" },
        about: { "@id": person["@id"] },
        mainEntity: { "@id": SITE + "/#projects" },
      },
      {
        "@type": "ItemList",
        "@id": SITE + "/#projects",
        name: "Projects by Ander507",
        itemListElement: projects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            "@id": SITE + "/projects/" + p.slug + "#software",
            name: p.title,
            url: SITE + "/projects/" + p.slug,
            description: p.description,
            author: { "@id": person["@id"] },
          },
        })),
      },
    ],
  };
}

export function projectLd(p: Project) {
  const platform = CATEGORY_LABELS[p.slug === "snipclip" ? "desktop" : p.category];
  const url = `${SITE}/projects/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": url + "#software",
    name: p.title,
    description: p.longDescription,
    url,
    applicationCategory: platform.schemaCategory,
    operatingSystem: platform.schemaOS,
    ...(p.coverImage ? { image: `${SITE}${p.coverImage}` } : {}),
    author: person,
    featureList: p.features,
    sameAs: repoLink(p)?.href ?? new URL(p.href, SITE).href,
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
