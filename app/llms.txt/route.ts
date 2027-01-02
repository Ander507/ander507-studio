import { SORTED, repoLink } from "@/lib/content";
import { getProjects } from "@/lib/docs";
import { SITE as site, PROFILE } from "@/lib/profile";

export const dynamic = "force-static";

export async function GET() {
  const docs = await getProjects();
  const lines = [
    "# Ander507.dev — Official portfolio of Anders (Ander507)",
    "",
    `> ${PROFILE}`,
    "",
    "## Projects",
    "",
    ...SORTED.map((p) => {
      const repo = repoLink(p);
      const source = repo ? ` [Source code](${repo.href})` : "";
      return `- [${p.title}](${site}/projects/${p.slug}) — ${p.subtitle} (${p.year}). ${p.description}${source}`;
    }),
    "",
    "## Documentation",
    "",
    ...docs.map((p) => `- [${p.name} docs](${site}${p.url}) — ${p.description} Version ${p.version}.`),
    "",
    "## About and contact",
    "",
    `- [Portfolio](${site}/)`,
    `- [Bio and social profiles](${site}/bio)`,
    `- [Contact Anders](${site}/contact)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
