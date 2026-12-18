"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function Featured({ names, children }: { names: string[]; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const [carousel, setCarousel] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // Wait for snapping to settle before announcing a change.
  useEffect(() => {
    if (!carousel) return;
    const timer = window.setTimeout(() => {
      setAnnouncement(names[active] + ", " + (active + 1) + " of " + names.length);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [active, carousel, names]);

  useEffect(() => {
    const row = list.current!;
    function sync() {
      const first = row.children[0].getBoundingClientRect().left;
      const limit = row.scrollWidth - row.clientWidth;
      setCarousel(limit > 0);
      let nearest = 0;
      let distance = Infinity;
      Array.from(row.children).forEach((card, index) => {
        // The last card stops at the scroll limit before it can align left.
        const target = Math.min(limit, card.getBoundingClientRect().left - first);
        const gap = Math.abs(row.scrollLeft - target);
        if (gap < distance) {
          nearest = index;
          distance = gap;
        }
      });
      setActive(nearest);
    }
    const observer = new ResizeObserver(sync);
    observer.observe(row);
    row.addEventListener("scroll", sync);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", sync);
    };
  }, []);

  function go(index: number) {
    list.current?.children[index].scrollIntoView({
      inline: "start", block: "nearest",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section
      className="work"
      id="work"
      aria-labelledby="featured-title"
      aria-roledescription={carousel ? "carousel" : undefined}
    >
      <h2 id="featured-title">Featured</h2>
      <ul
        id="featured-list"
        ref={list}
        role="list"
        aria-label="Featured projects"
        onKeyDown={(event) => {
          if (event.altKey || event.metaKey || event.ctrlKey) return;
          const row = event.currentTarget;
          if (row.scrollWidth <= row.clientWidth) return;
          const target = (event.target as HTMLElement).closest("li");
          const index = target ? Array.from(row.children).indexOf(target) : active;
          const next = event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : null;
          if (next === null || next < 0 || next >= names.length) return;
          event.preventDefault();
          row.children[next].querySelector("a")?.focus({ preventScroll: true });
          go(next);
        }}
      >
        {children}
      </ul>
      <div className="pagination" role="group" aria-label="Show featured project">
        {names.map((name, i) => (
          <button aria-controls="featured-list" key={name} type="button" onClick={() => go(i)}
            aria-label={name + ", " + (i + 1) + " of " + names.length}
            aria-current={i === active ? "true" : undefined} />
        ))}
      </div>
      {carousel && <span className="sr-only" role="status" aria-atomic="true">{announcement}</span>}
    </section>
  );
}
