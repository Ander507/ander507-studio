/**
 * Download counts, read on the server and refreshed once a day. Nothing is asked from the visitor's browser.
 * A source that cannot be read is left out: never a zero, an old number or a guess.
 */
type Source = { site: string; url: string; read: (data: any) => unknown };

const modrinth = (slug: string): Source => ({
  site: "Modrinth",
  url: `https://api.modrinth.com/v2/project/${slug}`,
  read: (data) => data?.downloads,
});

// CurseForge's own API needs a key. CFWidget publishes the same public number, but can lag behind.
const curseforge = (id: number): Source => ({
  site: "CurseForge",
  url: `https://api.cfwidget.com/${id}`,
  read: (data) => data?.downloads?.total,
});

// A project on both sites gets both, for example [modrinth("name"), curseforge(123)].
const SOURCES: Record<string, Source[]> = {
  packetspy: [modrinth("packet-spy")],
  // Its CurseForge page (1178206) has no approved files yet. Add curseforge(1178206) here, and a link in projects.ts, once it does.
  catzycraft: [modrinth("catzycraft")],
  chalkline: [curseforge(1904263)],
};

const LIMIT = 4000;

async function load(source: Source): Promise<unknown> {
  const res = await fetch(source.url, {
    headers: { "User-Agent": "portfolio-site" },
    next: { revalidate: 86400 },
    signal: AbortSignal.timeout(LIMIT),
  });
  return res.ok ? source.read(await res.json()) : null;
}

async function countOf(source: Source): Promise<number | null> {
  // Next can drop the signal from a cached fetch, so a service that never answers is also given up on here.
  let timer: ReturnType<typeof setTimeout> | undefined;
  const giveUp = new Promise<null>((resolve) => { timer = setTimeout(resolve, LIMIT + 500, null); });
  const count = await Promise.race([load(source).catch(() => null), giveUp]);
  clearTimeout(timer);
  return typeof count === "number" && Number.isInteger(count) && count > 0 ? count : null;
}

/**
 * For example "1,198 downloads on Modrinth", or "1,198 downloads on Modrinth · 63 on CurseForge" for a project on both.
 * The numbers are never added together. Null when there is nothing to show.
 */
export async function downloadsOf(slug: string): Promise<string | null> {
  const sources = SOURCES[slug] ?? [];
  const counts = await Promise.all(sources.map(countOf));
  const parts: string[] = [];
  counts.forEach((count, i) => {
    if (count === null) return;
    const word = parts.length ? "" : count === 1 ? " download" : " downloads";
    parts.push(`${count.toLocaleString("en-US")}${word} on ${sources[i].site}`);
  });
  return parts.length ? parts.join(" · ") : null;
}
