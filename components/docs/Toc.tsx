"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/markdown";

export default function Toc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      let current = headings[0]?.id;
      for (const h of headings) {
        const top = document.getElementById(h.id)?.getBoundingClientRect().top;
        if (top !== undefined && top < 120) current = h.id;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd && window.scrollY > 0) current = headings[headings.length - 1]?.id;
      setActive(current);
    }
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [headings]);

  return (
    <ul>
      {headings.map((h) => (
        <li key={h.id} className={h.depth > 2 ? "toc-sub" : undefined}>
          <a href={`#${h.id}`} aria-current={h.id === active ? "location" : undefined}>
            {h.text}
          </a>
        </li>
      ))}
    </ul>
  );
}
