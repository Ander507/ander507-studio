"use client";

import { BookOpen, ChevronUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { OPEN_PAGES, openDocs } from "@/lib/docs-events";

/** Inside a project's docs, the phone bar's Docs item opens the page list instead of leaving the page. */
export default function DocsTab() {
  if (!usePathname().startsWith("/docs/")) return null;
  return (
    <button type="button" className="docs-tab" aria-haspopup="dialog" onClick={() => openDocs(OPEN_PAGES)}>
      <BookOpen aria-hidden="true" size={21} />
      <span>Docs<ChevronUp aria-hidden="true" size={13} /><span className="sr-only"> pages</span></span>
    </button>
  );
}
