"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { OPEN_PAGES } from "@/lib/docs-events";
import ProjectTabs from "./ProjectTabs";
import SearchButton from "./SearchButton";
import Sidebar, { type NavProject } from "./Sidebar";

/** The page list on narrow screens: a modal <dialog> from the bottom, so focus is held inside and Esc closes it. */
export default function Drawer({ projects }: { projects: NavProject[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const project = projects.find((p) => p.slug === pathname.split("/")[2]);

  useEffect(() => dialog.current?.close(), [pathname]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 900px)");
    const onChange = () => wide.matches && dialog.current?.close();
    function open() {
      if (dialog.current?.open) return;
      dialog.current?.showModal();
      dialog.current?.querySelector(".tree [aria-current]")?.scrollIntoView({ block: "center" });
    }
    wide.addEventListener("change", onChange);
    window.addEventListener(OPEN_PAGES, open);
    return () => {
      wide.removeEventListener("change", onChange);
      window.removeEventListener(OPEN_PAGES, open);
    };
  }, []);

  if (!project) return null;
  return (
    <dialog
      ref={dialog}
      className="drawer"
      aria-label="Documentation pages"
      onClick={(e) => (e.target === dialog.current || (e.target as HTMLElement).closest("a, .search")) && dialog.current?.close()}
    >
      <div className="drawer-panel">
        <div className="drawer-head">
          <ProjectTabs projects={projects} current={project.slug} />
          <button type="button" className="drawer-close" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <SearchButton />
        <Sidebar project={project} />
        <Link className="drawer-all" href="/docs">All documentation</Link>
      </div>
    </dialog>
  );
}
