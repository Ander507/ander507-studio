import { SORTED, kindOf } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const site = "https://www.ander507.dev";
  const lines = [
    "# Ander507.dev",
    "",
    "> Anders (Ander507) is an HTX student who builds Windows utilities, web apps and Minecraft mods.",
    "",
    "## Projects",
    "",
    ...SORTED.map((p) => `- [${p.title}](${site}/projects/${p.slug}) (${kindOf(p)}, ${p.year}): ${p.description}`),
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
