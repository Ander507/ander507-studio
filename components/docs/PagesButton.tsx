"use client";

import { ChevronDown } from "lucide-react";
import { OPEN_PAGES, openDocs } from "@/lib/docs-events";

export default function PagesButton({ name }: { name: string }) {
  return (
    <button type="button" className="pages-button" aria-haspopup="dialog" onClick={() => openDocs(OPEN_PAGES)}>
      <span>{name} pages</span>
      <ChevronDown aria-hidden="true" size={17} />
    </button>
  );
}
