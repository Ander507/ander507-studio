"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { OPEN_SEARCH } from "@/lib/docs-events";

// The dialog's code and the index are only fetched once search is opened.
const SearchDialog = dynamic(() => import("./SearchDialog"), { ssr: false });

export default function SearchHost() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const show = () => setOpen(true);
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      const slash = e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey;
      const ctrlK = e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey);
      if (slash || ctrlK) {
        e.preventDefault();
        show();
      }
    }
    window.addEventListener(OPEN_SEARCH, show);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_SEARCH, show);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return open && <SearchDialog onClose={close} />;
}
