"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export interface NavProject {
  slug: string;
  name: string;
  url: string;
  groups: { id: string; title: string; pages: { url: string; title: string }[] }[];
}

export default function Sidebar({ project }: { project: NavProject }) {
  const pathname = usePathname();
  const current = (url: string) => (pathname === url ? "page" : undefined);
  return (
    <nav aria-label={`${project.name} pages`} className="tree" data-project={project.slug}>
      <ul>
        <li><Link href={project.url} aria-current={current(project.url)}>Overview</Link></li>
      </ul>
      {project.groups.map((g) => (
        <div key={g.id}>
          <p>{g.title}</p>
          <ul aria-label={g.title}>
            {g.pages.map((p) => (
              <li key={p.url}><Link href={p.url} aria-current={current(p.url)}>{p.title}</Link></li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
