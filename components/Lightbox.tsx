"use client";

import { X, ZoomIn, ZoomOut } from "lucide-react";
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
  const stage = useRef<HTMLDivElement>(null);
  const lastTap = useRef(0);
  const [zoomed, setZoomed] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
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
      setZoomed(false);
      lastTap.current = 0;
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
  function step(delta: number) {
    lastTap.current = 0;
    setZoomed(false);
    setIndex((i) => (i + delta + items.length) % items.length);
  }

  function toggleZoom(x = 0.5, y = 0.5) {
    lastTap.current = 0;
    setZoomed(!zoomed);
    requestAnimationFrame(() => {
      const area = stage.current;
      if (!area) return;
      area.scrollLeft = area.scrollWidth * x - area.clientWidth / 2;
      area.scrollTop = area.scrollHeight * y - area.clientHeight / 2;
    });
  }
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="lb"
      aria-label="Screenshot viewer"
      onClose={() => trigger.current?.focus()}
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (!zoomed && (target === dialog.current || target === stage.current)) close();
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (zoomed) {
          const dx = event.key === "ArrowRight" ? 64 : event.key === "ArrowLeft" ? -64 : 0;
          const dy = event.key === "ArrowDown" ? 64 : event.key === "ArrowUp" ? -64 : 0;
          if (dx || dy) {
            event.preventDefault();
            stage.current?.scrollBy(dx, dy);
          }
          return;
        }
        if (!many) return;
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      {item && (
        <>
          <div className="lb-tools">
            <button type="button" className="lb-btn" onClick={() => toggleZoom()}
              aria-label={zoomed ? "Fit screenshot" : "Zoom in"}>
              {zoomed ? <ZoomOut size={22} /> : <ZoomIn size={22} />}
            </button>
            <button type="button" className="lb-btn" onClick={close} aria-label="Close viewer">
              <X size={24} />
            </button>
          </div>
          <div
            ref={stage}
            className={zoomed ? "lb-stage is-zoomed" : "lb-stage"}
            onTouchStart={({ touches }) => {
              swipe.current = !zoomed && touches.length === 1 && touches[0].clientX > 20
                && touches[0].clientX < window.innerWidth - 20
                ? { x: touches[0].clientX, y: touches[0].clientY }
                : null;
            }}
            onTouchCancel={() => { swipe.current = null; }}
            onTouchEnd={({ changedTouches }) => {
              const start = swipe.current;
              swipe.current = null;
              if (zoomed || !many || !start || (window.visualViewport?.scale ?? 1) > 1) return;
              const dx = changedTouches[0].clientX - start.x;
              const dy = changedTouches[0].clientY - start.y;
              if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- the original file, unresized */}
            <img className="lb-img" src={item.src} alt={item.alt} width={item.w} height={item.h}
              onClick={(event) => {
                const now = event.timeStamp;
                if (lastTap.current && now - lastTap.current < 350) {
                  const rect = event.currentTarget.getBoundingClientRect();
                  toggleZoom((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
                } else {
                  lastTap.current = now;
                }
              }}
            />
          </div>
          <div className="lb-bar">
            <p className="lb-caption">
              {item.alt}
              <span className="lb-size">
                {item.w} × {item.h}
              </span>
            </p>
            <p className="lb-hint">{zoomed ? "Drag to pan · Double-tap to fit" : many ? "Swipe to browse · Double-tap to zoom" : "Double-tap to zoom"}</p>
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
              <button type="button" className="lb-btn lb-close" onClick={close}>
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
