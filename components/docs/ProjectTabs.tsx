import Link from "next/link";

export default function ProjectTabs({ projects, current }: { projects: { slug: string; name: string; url: string }[]; current: string }) {
  return (
    <nav aria-label="Projects" className="project-tabs">
      {projects.map((p) => (
        <Link key={p.slug} href={p.url} aria-current={p.slug === current ? "true" : undefined}>{p.name}</Link>
      ))}
    </nav>
  );
}
