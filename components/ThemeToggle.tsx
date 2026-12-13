"use client";

import type { ReactNode } from "react";

export const THEME_KEY = "ander-theme";

interface Props {
  className?: string;
  /** shown while the page is dark */
  toLight: ReactNode;
  /** shown while the page is light */
  toDark: ReactNode;
}

function currentTheme(root: HTMLElement): "light" | "dark" {
  const set = root.dataset.theme;
  if (set === "light" || set === "dark") return set;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

/**
 * Flips the site between light and dark and remembers the choice. Which label shows
 * is decided in CSS (app/site.css), so the server-rendered button is already right.
 */
export default function ThemeToggle({ className, toLight, toDark }: Props) {
  function toggle() {
    const root = document.documentElement;
    const next = currentTheme(root) === "light" ? "dark" : "light";
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // storage blocked: the choice lasts for this page only
      }
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && "startViewTransition" in document) {
      (document as Document & { startViewTransition: (cb: () => void) => unknown }).startViewTransition(apply);
    } else {
      apply();
    }
  }

  return (
    <button type="button" className={className} onClick={toggle}>
      <span className="tt-to-light">
        <span className="sr-only">Switch to </span>
        {toLight}
      </span>
      <span className="tt-to-dark">
        <span className="sr-only">Switch to </span>
        {toDark}
      </span>
    </button>
  );
}
