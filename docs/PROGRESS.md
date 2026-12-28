# Progress — site redesign (updated 2026-12-13)

## Where things stand
The user picked **Concept C (Letter)** from the three prototypes. It is now the real site, **committed on branch `redesign`** (made from `main`). **Not pushed, no PR, not deployed.** Production (`main`, ander507.dev) is unchanged.

- Run: `npm run dev`, then open http://localhost:3000
- The prototype code (`app/concepts/`) was deleted at the user's request. What's left of them is local and untracked: `docs/concepts/comparison.html` with 36 screenshots in `docs/concepts/shots/` (about 10 MB, kept out of git).
- After deleting `app/concepts/`, plain `npx tsc --noEmit` reports errors from the dev server's stale `.next/types/app/concepts/*`. They go away when the dev server restarts; the source and `next build` are clean.
- The no-Claude-attribution guard is installed in this clone (`.claude/settings.json`, `.claude/git-identity`, `.claude/hooks/`, `.githooks/`, `core.hooksPath=.githooks`) but **not committed**: committing it needs the user's OK, and it must be committed and pushed before any cloud session works on this repo.

## What changed versus `main`
- Every page uses C: `/`, `/projects/[slug]`, `/bio`, plus **`/contact`** (was a static HTML page in `public/contact/`, now a Next page with the same fields, honeypot and `/api/contact` call) and a new **404**.
- **Age updates itself** from the birthday (23 Nov 2007, Copenhagen time): `lib/age.ts`. Pages rebuild daily (`revalidate = 86400` in `app/(site)/layout.tsx`); the root layout uses `generateMetadata` so the description updates too. It shows 19 as of now.
- **Theme**: an inline script in `app/layout.tsx` sets `data-theme` on `<html>` from `localStorage["ander-theme"]` before paint; with no choice saved, the site follows the system. Pages stay static.
- **Link preview and icons** were redrawn in C's look (`lib/og.tsx`; Newsreader is fetched from Google Fonts with a fallback to the default font).
- Removed: `components/PortfolioPage.tsx`, `ProjectDetailPage.tsx`, `TextRoll.tsx` and their CSS, the Oswald font, `public/contact/index.html` and its rewrite, and the stale `public/sitemap.xml` and `public/robots.txt` (production already served the generated ones; in dev they caused a 500).
- `/noteai` (static page in `public/noteai/`) is untouched and keeps its own design.

## Layout of the code
- `app/layout.tsx`: root html/body, metadata, theme script. `app/globals.css`: Tailwind, used only as a reset.
- `app/(site)/`: the site's route group (layout with `SiteShell`, template, pages, `contact/ContactForm.tsx`). It keeps the shell off any route outside it (`/api`, and anything added later that should not have the rail).
- `app/not-found.tsx`: wraps itself in `SiteShell` (it renders outside the group).
- `app/site.css`: all site styles (theme plumbing, viewer, pages, contact, 404).
- `components/`: `SiteShell`, `Lightbox` (`<dialog>` viewer), `Shot` (crop or real size, never upscaled), `ThemeToggle`, `NavLink`, `JsonLd`.
- `lib/content.ts`: what the site shows, derived from `lib/projects.ts` (image sizes and crops, kinds, links, bio links). New screenshots need an entry in `IMG`.
- `lib/age.ts`, `lib/og.tsx`.
- Unused now, left in `package.json`: `motion`, `lucide-react`.

## QA (production build, all passing)
- `tsc --noEmit` and `next build` pass (built in a scratch copy because the dev server uses `.next`). Site pages are static with a 1-day revalidate.
- axe-core 4.14, WCAG 2.2 AA plus best practice: 7 pages × 2 themes, 0 violations.
- 28 page loads: correct status (404 for unknown URLs), no console errors, theme applied before paint.
- No horizontal overflow at 320 to 1920 px, touch and mouse.
- 14 internal links OK. Keyboard: skip link, toggle and persistence after reload, lightbox (Enter, arrows, Esc, focus return), `aria-current` per nav item.
- Contact form tested against a faked `/api/contact` (nothing sent): native validation, subject picks, success, error, reset.
- Age function tested across the birthday boundary in Copenhagen time.
- Not tested: a real screen reader, Safari and Firefox; sending a real message through Discord.

## Next steps (waiting on the user)
1. Push `redesign` and open a PR into `main`. Vercel deploys `main`, so merging is the go-live step. Ask before each.
2. Commit the attribution guard files (with the user's OK).
3. Optional: drop the unused `motion` and `lucide-react` dependencies.

## Docs platform (branch `docs-platform`, 2026-12-25)
Live on ander507.dev since 2026-12-25. `/docs`, `/docs/<project>`, `/docs/<project>/<section>/<page>`.

- Content: `content/docs/<project>/config.json` and `<section>/<page>.md` (front matter `title`, `description`, `order`, optional `since`). Sections must be listed in `config.json`. Images go in `public/docs/<project>/`.
- Syntax: `[[J]]` for keys, `> [!NOTE]` / `> [!WARNING]` callouts, relative `.md` links work. Raw HTML is dropped.
- Code: `lib/docs.ts`, `lib/markdown.ts`, `lib/docs-meta.ts`, `components/docs/`, `app/(docs)/`, `app/docs/search-index.json/`.
- Versions: `versions[0]` in the config is shown. There is no switcher yet.
- Open: Chalkline has only the introduction; `github.com/Ander507/Chalkline` is not publicly reachable yet; "Edit this page" points at `main`, so it works after merge.

## Vercel Analytics on every page (branch `analytics-all-pages`, 2026-12-28)
- The script moved from the contact page to `app/layout.tsx`, so docs, projects, bio and the 404 are counted too. `public/noteai/index.html` is static and loads it itself; any new static page in `public/` must do the same.
- Checked on a production build with `VERCEL=1`: every sitemap URL, `/noteai` and the 404 carry the script. Not deployed yet.
