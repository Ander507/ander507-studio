"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

// The dialog's code and the index are only fetched once search is opened.
const SearchDialog = dynamic(() => import("./SearchDialog"), { ssr: false });

export default function SearchButton() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      const slash = e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey;
      const ctrlK = e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey);
      if (slash || ctrlK) {
        e.preventDefault();
        setOpen(true);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button type="button" className="search" onClick={() => setOpen(true)} aria-keyshortcuts="/ Control+K" aria-haspopup="dialog">
        <span>Search docs</span>
        <kbd aria-hidden="true">/</kbd>
      </button>
      {open && <SearchDialog onClose={close} />}
    </>
  );
}
