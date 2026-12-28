import type { ReactNode } from "react";
import { getProjects, type DocProject } from "@/lib/docs";
import PagesButton from "./PagesButton";
import ProjectTabs from "./ProjectTabs";
import SearchButton from "./SearchButton";
import Sidebar from "./Sidebar";

/** Page tree on the left, content, and an optional column on the right. */
export default async function Frame({ project, aside, children }: { project: DocProject; aside?: ReactNode; children: ReactNode }) {
  const projects = (await getProjects()).map(({ slug, name, url }) => ({ slug, name, url }));
  return (
    <div className="frame">
      <div className="side">
        <ProjectTabs projects={projects} current={project.slug} />
        <SearchButton />
        <Sidebar project={{
          slug: project.slug, name: project.name, url: project.url,
          groups: project.groups.map((g) => ({ id: g.id, title: g.title, pages: g.pages.map((p) => ({ url: p.url, title: p.title })) })),
        }} />
      </div>
      <main id="main" className="content">
        <div className="doc-bar"><PagesButton name={project.name} /><SearchButton /></div>
        {children}
      </main>
      <div className="aside">{aside}</div>
    </div>
  );
}
