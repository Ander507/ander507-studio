"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface Item {
  src: string;
  alt: string;
  w: number;
  h: number;
}

const EVENT = "site-zoom";

/** Wraps a picture in a button that opens it in the shared viewer at its real resolution. */
export function Zoom({
  src,
  alt,
  w,
  h,
  group = "page",
  className,
  children,
}: Item & { group?: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={className}
      data-zoom={group}
      data-src={src}
      data-alt={alt}
      data-w={w}
      data-h={h}
      aria-label={`View full size: ${alt}`}
      onClick={(event) =>
        window.dispatchEvent(new CustomEvent(EVENT, { detail: { group, el: event.currentTarget } }))
      }
    >
      {children}
    </button>
  );
}

/** One per page shell. Collects every Zoom in the same group so arrows can step through them. */
export function LightboxHost() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    function open(event: Event) {
      const { group, el } = (event as CustomEvent<{ group: string; el: HTMLElement }>).detail;
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>(`[data-zoom="${CSS.escape(group)}"]`),
      );
      const seen = new Set<string>();
      const list: Item[] = [];
      for (const node of nodes) {
        const src = node.dataset.src!;
        if (seen.has(src)) continue;
        seen.add(src);
        list.push({ src, alt: node.dataset.alt ?? "", w: Number(node.dataset.w), h: Number(node.dataset.h) });
      }
      setItems(list);
      setIndex(Math.max(0, list.findIndex((item) => item.src === el.dataset.src)));
      trigger.current = el;
      dialog.current?.showModal();
    }
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);

  const item = items[index];
  const many = items.length > 1;
  const step = (delta: number) => setIndex((i) => (i + delta + items.length) % items.length);
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="lb"
      aria-label="Screenshot viewer"
      onClose={() => trigger.current?.focus()}
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (target === dialog.current || target.classList.contains("lb-stage")) close();
      }}
      onKeyDown={(event) => {
        if (!many) return;
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      {item && (
        <>
          <div className="lb-stage">
            {/* eslint-disable-next-line @next/next/no-img-element -- the original file, unresized */}
            <img className="lb-img" src={item.src} alt={item.alt} width={item.w} height={item.h} />
          </div>
          <div className="lb-bar">
            <p className="lb-caption">
              {item.alt}
              <span className="lb-size">
                {item.w} × {item.h}
              </span>
            </p>
            <div className="lb-actions">
              {many && (
                <>
                  <button type="button" className="lb-btn" onClick={() => step(-1)} aria-label="Previous screenshot">
                    ←
                  </button>
                  <span className="lb-count" aria-live="polite">
                    {index + 1} / {items.length}
                  </span>
                  <button type="button" className="lb-btn" onClick={() => step(1)} aria-label="Next screenshot">
                    →
                  </button>
                </>
              )}
              <a className="lb-btn lb-original" href={item.src} target="_blank" rel="noopener">
                Original<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <button type="button" className="lb-btn" onClick={close} autoFocus>
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
