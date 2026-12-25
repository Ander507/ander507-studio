import { getProjects } from "@/lib/docs";
import { renderMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";

export async function GET() {
  const entries = [];
  for (const project of await getProjects()) {
    for (const p of project.pages) {
      const { chunks } = await renderMarkdown(p.body, p.project, p.section);
      for (const c of chunks) {
        entries.push({
          url: c.id ? `${p.url}#${c.id}` : p.url,
          project: project.name,
          title: p.title,
          heading: c.heading,
          text: (c.id ? c.text : `${p.description} ${c.text}`).trim(),
        });
      }
    }
  }
  return Response.json(entries);
}
