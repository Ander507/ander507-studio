# Progress: black glass redesign (updated 2026-12-28)

## Where things stand
Branch `glass-redesign`, worktree `../ander507-studio-glass`, based on `origin/main` (7a1d01d). Committed on this branch for a Vercel preview. **Not merged, production is unchanged.**

The user chose the layout of a page ChatGPT made (header with logo, two-column projects on coloured mats) on their "Black Glass" look. English only.

- Look at it: `npx next start -p 4517` in the worktree after `npx next build`, then http://localhost:4517
- **Never write the user's city on the site.** Only "Denmark".

## How it works
- `components/SiteShell.tsx`: frosted header, `.room` (four drifting light beams and grain), `.pane` (the glass sheet), footer. All styles in `app/site.css`; the Tailwind import is only a reset.
- `components/Home.tsx`: the home page. `selectedSlugs` picks the four projects with pictures; the rest are listed under "More projects".
- **Greeting by country**: `lib/greeting.ts` has the words (72 greetings for 160 countries and territories, otherwise Hi; preview one at `/hi/<slug>`). `next.config.ts` rewrites `/` to the prebuilt `/hi/<word>` from Vercel's `x-vercel-ip-country` header, so pages stay static. The canonical URL stays `/`.
- `components/Mark.tsx`: the pixel "A", redrawn from the user's GitHub picture. Also in `lib/og.tsx` (favicon, app icon, link preview).
- `components/Clock.tsx`: time in Denmark, filled in by the browser. `components/Socials.tsx`: icons.
- `lib/content.ts`: `MAT` holds each project's background colour. New screenshots need an entry in `IMG`.
- Chalkline was added to `lib/projects.ts`; its facts come from its docs and README.
- Docs share the font, colours, logo and frosted top bar (`app/(docs)/docs.css`).
- Analytics: `app/layout.tsx` and `public/noteai/index.html` match branch `analytics-all-pages` (7dfe722).

## QA (production build)
- `tsc` and `next build` pass. Every country in `lib/greeting.ts` checked through the header, plus US and none.
- Ten pages in dark and light, 1440 and 390 px: no page errors, broken images or sideways scrolling; also none at 320 to 1920 px on four pages.
- Contrast measured from pixels on 466 texts in the first screen of six pages: all at least WCAG AA.
- Keyboard image viewer, theme memory, contact form (error and success, faked, nothing sent), analytics in a `VERCEL=1` build.
- Fallbacks: reduced motion, no `backdrop-filter`, forced colours.
- Not tested: Safari, Firefox, real phones, a screen reader, and the country greeting on Vercel itself (needs a preview deploy).

## Blind reviews and what changed (2026-12-28)
Ten AI reviewers played visitors, average 6.7 of 10 (mod users 8, buyers 5 to 6). Fixed after that:

- Paid work is a "maybe, depending on the job and the price" (the user's answer). Said once on the home page and once on `/contact`. No prices, availability or promises.
- Home cards use close crops: `CARD` and `cardOf` in `lib/content.ts`, files `card.webp` and `chalkline-card.webp`.
- PacketSpy, SnipClip and AuraWatch texts rewritten from their docs and READMEs. New optional `worksWith` and `license` fields in `lib/projects.ts`, shown under Details.
- Still open: a SnipClip screenshot with saved text in it, and an AuraWatch one with film results. SnipClip and AuraWatch have no license file on GitHub.

### Round 2 (ten fresh reviewers, same roles): average 6.9
Visitor 7, Chalkline docs 8, recruiter 7, mod developer 8, bakery 6, founder 6, server owner 7, SnipClip 7, designer 6, phone visitor 7.

- Before round 2: hero button and less empty space, `price` and `notes` ("Good to know") in `lib/projects.ts`, contact page links to projects, docs note on Chalkline's test version.
- After round 2, not reviewed again: phone card pictures zoomed, bio lists, PacketSpy JSON wording, and zlib.lol corrected (encryption is optional and off by default, links expire after 1 hour to 7 days).
- Needs the user: SnipClip and AuraWatch screenshots, a starting price, a website made for someone else, a CV or skills list.
- The branch now sits on `origin/main` 7a1d01d (analytics on every page, zlib.lol text corrected).

### Phone layout (after the user tried the preview on a phone)
Up to 740px wide the site has its own layout, at the end of `app/site.css`: no glass sheet, no moving light or page-sized blur, a frosted menu fixed at the bottom, pictures to the screen edges and extra screenshots in a sideways swipe row (`.shots`). The country greeting is confirmed from Denmark on Vercel.

### Documentation in the site's look
The docs use the site's own bar (`components/Masthead.tsx`), light and glass from `app/site.css`; `app/(docs)/docs.css` only holds the page tree and the text. One orange accent instead of a colour per project. On phones the bottom bar stays, and inside a project its Docs item opens the page list (`components/DocsTab.tsx`, `components/docs/Drawer.tsx`). The page list and search are opened with events from `lib/docs-events.ts`. Chalkline is on CurseForge since 2026-12-28; Modrinth is still in review, so update the installation page and `lib/projects.ts` when it opens.

### After the third blind review (average 7.0, was 6.9 and 6.7)
Chalkline first on the home page, docs as wide as the other pages, download link, version and maker on each docs overview, a "capture only while open" note for PacketSpy, honest Ztionix text and sharp new pictures of zlib.lol and Ztionix. SnipClip stays as it is until its V2 is finished; new pictures come from that session.

Download counts (`lib/downloads.ts`): PacketSpy and CatzyCraft from Modrinth, Chalkline from CurseForge through CFWidget, read on the server and refreshed daily. On the project pages, and on the home page for PacketSpy. A source that cannot be read shows nothing. A project can have several sources, shown side by side. CatzyCraft shows Modrinth only: its CurseForge page (project ID 1178206) has no approved files, so nobody can download it there. Add the link and the count once a file is approved.

## Next steps (ask before each)
1. The user looks at it locally and says what to change.
2. Commit (use the `no-claude-attribution` skill first), push, open a PR. Check the greeting on the preview deploy before merging.

---

# Older notes: "Letter" redesign (2026-12-13), replaced by the above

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

## SnipClip 2.0 (branch `snipclip-v2`, 2027-01-01)
- New pictures and logo on the home and project pages, 17 docs pages in `content/docs/snipclip/`, docs listed in `llms.txt`, and the docs project switcher made to fit three names.
- Facts were checked against the SnipClip source at tag `v2.0.0`, not only its README. Pictures come from its `docs/screenshots` (made-up clips); use only Graphite or OLED Black.
- When Microsoft stops flagging `setup.exe`, update `getting-started/installation.md`, `help/troubleshooting.md` and the "How to install it" note in `lib/projects.ts`.
- In a pull request. Merging it publishes the site, so that needs the user's OK.
