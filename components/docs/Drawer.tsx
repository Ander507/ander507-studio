"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/** The sidebar on narrow screens: a modal <dialog>, so focus is held inside and Esc closes it. */
export default function Drawer({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => dialog.current?.close(), [pathname]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 900px)");
    const onChange = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        Pages
      </button>
      <dialog
        ref={dialog}
        className="drawer"
        aria-label="Documentation pages"
        onClick={(e) => (e.target === dialog.current || (e.target as HTMLElement).closest("a")) && dialog.current?.close()}
      >
        <div className="drawer-panel">
          <button type="button" className="drawer-close" onClick={() => dialog.current?.close()}>
            Close
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
