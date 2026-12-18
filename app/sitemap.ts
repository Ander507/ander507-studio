import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";

const SITE_URL = "https://www.ander507.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries = PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/bio`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...projectEntries,
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    // A static page served from `public/` via a rewrite in `next.config.ts`.
    {
      url: `${SITE_URL}/noteai`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}

