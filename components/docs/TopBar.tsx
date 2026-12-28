"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Mark from "@/components/Mark";
import ThemeToggle from "@/components/ThemeToggle";
import Drawer from "./Drawer";
import SearchButton from "./SearchButton";
import Sidebar, { type NavProject } from "./Sidebar";

export default function TopBar({ projects }: { projects: NavProject[] }) {
  const slug = usePathname().split("/")[2];
  const project = projects.find((p) => p.slug === slug);
  const tabs = (
    <nav aria-label="Projects" className="project-tabs">
      {projects.map((p) => (
        <Link key={p.slug} href={p.url} aria-current={p.slug === slug ? "true" : undefined}>{p.name}</Link>
      ))}
    </nav>
  );
  return (
    <header className="topbar">
      <Drawer>
        {tabs}
        {project && <Sidebar project={project} />}
        <Link className="drawer-site" href="/">Back to ander507.dev</Link>
      </Drawer>
      <p className="brand">
        <Link href="/" className="brand-home"><Mark width={24} />Ander507</Link>
        <Link href="/docs">Docs</Link>
      </p>
      {tabs}
      <SearchButton />
      <ThemeToggle
        className="theme"
        toLight={<><Sun aria-hidden="true" size={18} /><span className="sr-only">light theme</span></>}
        toDark={<><Moon aria-hidden="true" size={18} /><span className="sr-only">dark theme</span></>}
      />
    </header>
  );
}
