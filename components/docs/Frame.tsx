import type { ReactNode } from "react";
import type { DocProject } from "@/lib/docs";
import Sidebar from "./Sidebar";

/** Page tree on the left, content, and an optional column on the right. */
export default function Frame({ project, aside, children }: { project: DocProject; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="frame" data-project={project.slug}>
      <div className="side">
        <Sidebar project={{
          slug: project.slug, name: project.name, url: project.url,
          groups: project.groups.map((g) => ({ id: g.id, title: g.title, pages: g.pages.map((p) => ({ url: p.url, title: p.title })) })),
        }} />
      </div>
      <main id="main" className="content">{children}</main>
      <div className="aside">{aside}</div>
    </div>
  );
}
