"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

interface Entry { url: string; project: string; title: string; heading: string; text: string }

let cached: Promise<Entry[]> | undefined;
function loadIndex() {
  cached ??= fetch("/docs/search-index.json").then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json() as Promise<Entry[]>;
  });
  cached.catch(() => (cached = undefined));
  return cached;
}

function search(index: Entry[], query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return index
    .map((e) => {
      const title = e.title.toLowerCase();
      const heading = e.heading.toLowerCase();
      const body = e.text.toLowerCase();
      const project = e.project.toLowerCase();
      let score = 0;
      for (const t of terms) {
        const s =
          (title.includes(t) ? (e.heading ? 4 : 12) : 0) +
          (heading.includes(t) ? 8 : 0) +
          (body.includes(t) ? 2 : 0) +
          (project.includes(t) ? 1 : 0);
        if (!s) return { e, score: 0 };
        score += s;
      }
      return { e, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map(({ e }) => {
      const at = Math.max(0, e.text.toLowerCase().indexOf(terms[0]) - 40);
      return { ...e, snippet: (at ? "…" : "") + e.text.slice(at, at + 120) };
    });
}

export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [index, setIndex] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = useMemo(() => search(index ?? [], query), [index, query]);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    loadIndex().then(setIndex, () => setFailed(true));
  }, []);

  useEffect(() => {
    document.getElementById(`hit-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const close = () => dialog.current?.close();

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length) setActive((a) => (a + (e.key === "ArrowDown" ? 1 : results.length - 1)) % results.length);
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      close();
      router.push(results[active].url);
    }
  }

  const status = failed
    ? "Search could not load. Close this and try again."
    : !query.trim()
      ? "Type to search. Arrow keys move, Enter opens."
      : !index
        ? "Loading"
        : results.length
          ? `${results.length} ${results.length === 1 ? "result" : "results"}`
          : "Nothing found";

  return (
    <dialog
      ref={dialog}
      className="search-dialog"
      aria-label="Search documentation"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div className="search-panel">
        <div className="search-bar">
          <input
            type="text"
            autoFocus
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `hit-${active}` : undefined}
            aria-label="Search documentation"
            placeholder="Search documentation"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
          />
          <button type="button" onClick={close}>Close</button>
        </div>
        <ul id="search-results" role="listbox" aria-label="Results">
          {results.map((r, i) => (
            <li key={r.url} id={`hit-${i}`} role="option" aria-selected={i === active}>
              <Link href={r.url} tabIndex={-1} onClick={close} onMouseMove={() => setActive(i)}>
                <span className="hit-title">
                  {r.title}
                  {r.heading && <span className="hit-heading">{r.heading}</span>}
                </span>
                <span className="hit-project">{r.project}</span>
                <span className="hit-text">{r.snippet}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="search-status" role="status">{status}</p>
      </div>
    </dialog>
  );
}
