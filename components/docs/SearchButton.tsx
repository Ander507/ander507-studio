"use client";

import { Search } from "lucide-react";
import { OPEN_SEARCH, openDocs } from "@/lib/docs-events";

export default function SearchButton() {
  return (
    <button type="button" className="search" onClick={() => openDocs(OPEN_SEARCH)} aria-keyshortcuts="/ Control+K" aria-haspopup="dialog">
      <Search aria-hidden="true" size={17} />
      <span>Search docs</span>
      <kbd aria-hidden="true">/</kbd>
    </button>
  );
}
