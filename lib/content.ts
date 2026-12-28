// What the site shows, derived from lib/projects.ts.
// Nothing here adds project facts: "kind" and "context" restate what each longDescription already says.
import type { CSSProperties } from "react";
import { PROJECTS, type Project, type ProjectLink } from "@/lib/projects";

export type { Project, ProjectLink };

export interface ImageMeta {
  w: number;
  h: number;
  /** focal point for cropped thumbnails, CSS percentages */
  fx?: string;
  fy?: string;
  /** zoom for cropped thumbnails (1 = no zoom) */
  zoom?: number;
}

export interface Shot {
  src: string;
  alt: string;
}

// Real pixel sizes (several files are JPEGs with a .png name). Add new screenshots here.
export const IMG: Record<string, ImageMeta> = {
  "/projects/packetspy/card.webp": { w: 1200, h: 721 },
  "/projects/snipclip/card.webp": { w: 1200, h: 721 },
  "/projects/aurawatch/card.webp": { w: 1200, h: 721 },
  "/projects/chalkline-card.webp": { w: 1200, h: 721 },
  "/docs/chalkline/example.webp": { w: 1920, h: 1080 },
  "/docs/chalkline/waypoints.webp": { w: 1280, h: 720 },
  "/docs/chalkline/wheel.webp": { w: 1920, h: 1080 },
  "/projects/portsentinel/screenshot-1.png": { w: 1022, h: 658, fx: "0%", fy: "0%" },
  "/projects/portsentinel/screenshot-2.png": { w: 267, h: 116 },
  "/projects/portsentinel/screenshot-3.png": { w: 361, h: 140 },
  "/projects/snipclip/screenshot-1.png": { w: 1024, h: 547, fx: "0%", fy: "0%", zoom: 1.25 },
  "/projects/snipclip/screenshot-2.png": { w: 735, h: 395 },
  "/projects/snipclip/screenshot-3.png": { w: 1024, h: 545, fx: "0%", fy: "0%", zoom: 1.12 },
  "/projects/snipclip/icon.png": { w: 512, h: 512 },
  "/projects/aurawatch/screenshot-1.png": { w: 1024, h: 577, fx: "8%", fy: "12%", zoom: 1.7 },
  "/projects/aurawatch/screenshot-2.png": { w: 1024, h: 577, fx: "50%", fy: "6%", zoom: 1.55 },
  "/projects/ztionix-os/cover.png": { w: 1280, h: 720, fx: "50%", fy: "40%" },
  "/projects/omnitab/screenshot-1.png": { w: 1024, h: 577, fx: "50%", fy: "50%", zoom: 3.15 },
  "/projects/ztionix/screenshot-1.png": { w: 1024, h: 577, fx: "50%", fy: "22%", zoom: 1.5 },
  "/projects/ztionix/screenshot-2.png": { w: 1024, h: 577, fx: "50%", fy: "20%", zoom: 1.4 },
  "/projects/zlib/screenshot-1.png": { w: 1024, h: 577, fx: "50%", fy: "42%", zoom: 1.9 },
  "/projects/zlib/screenshot-2.png": { w: 1024, h: 577, fx: "50%", fy: "40%", zoom: 1.7 },
  "/projects/zlib/screenshot-3.png": { w: 1024, h: 577, fx: "50%", fy: "30%", zoom: 1.5 },
  "/projects/noteai/screenshot-1.png": { w: 830, h: 1024, fx: "50%", fy: "0%", zoom: 1.1 },
  "/projects/packetspy/live.webp": { w: 1920, h: 1080 },
  "/projects/packetspy/types.webp": { w: 1920, h: 1080 },
  "/projects/packetspy/light.webp": { w: 1920, h: 1080 },
  "/projects/packetspy/phone.webp": { w: 1920, h: 1080 },
};

export function meta(src: string): ImageMeta {
  return IMG[src] ?? { w: 1024, h: 577 };
}

/** Below this width an image is shown at its real size, never stretched. */
export const SMALL_IMAGE = 700;

// Newest first; Array.sort is stable so same-year projects keep their lib order.
export const SORTED: Project[] = [...PROJECTS].sort((a, b) => Number(b.year) - Number(a.year));

const KIND: Record<string, string> = {
  portsentinel: "Windows app",
  snipclip: "Windows app",
  aurawatch: "Web app",
  "ztionix-os": "Browser OS",
  omnitab: "New tab page",
  ztionix: "Web playground",
  zlib: "Web app",
  noteai: "Web app",
  packetspy: "Minecraft mod",
  chalkline: "Minecraft mod",
  catzycraft: "Minecraft modpack",
};

export function kindOf(p: Project): string {
  return KIND[p.slug] ?? "Project";
}

/** "Hack Club Stardance" for projects built for that program, else null. */
export function contextOf(p: Project): string | null {
  return p.category === "stardance" ? "Hack Club Stardance" : null;
}

const ICON: Record<string, string> = { snipclip: "/projects/snipclip/icon.png" };

export function iconOf(p: Project): string | null {
  return ICON[p.slug] ?? null;
}

/** Screenshots without app icons. */
export function gallery(p: Project): Shot[] {
  const icon = iconOf(p);
  return p.screenshots.filter((s) => s.src !== icon);
}

const THUMB: Record<string, string> = {
  aurawatch: "/projects/aurawatch/screenshot-2.png",
  ztionix: "/projects/ztionix/screenshot-1.png",
};

/** The image used for small previews: the most telling screenshot, not always the first. */
export function thumbOf(p: Project): Shot | null {
  const shots = gallery(p);
  const preferred = THUMB[p.slug];
  return shots.find((s) => s.src === preferred) ?? shots[0] ?? null;
}

/** Close crops for the home page, because a whole app window is unreadable at that size. */
const CARD: Record<string, string> = {
  packetspy: "/projects/packetspy/card.webp",
  snipclip: "/projects/snipclip/card.webp",
  aurawatch: "/projects/aurawatch/card.webp",
  chalkline: "/projects/chalkline-card.webp",
};

export function cardOf(p: Project): string | null {
  return CARD[p.slug] ?? thumbOf(p)?.src ?? null;
}

// The soft colour behind each project's pictures, so dark screenshots stand out on black.
const MAT: Record<string, [string, string]> = {
  portsentinel: ["#8593a6", "#354159"],
  snipclip: ["#d9b795", "#8b604b"],
  "ztionix-os": ["#799a9d", "#37545a"],
  aurawatch: ["#92849d", "#45384c"],
  chalkline: ["#8fa38c", "#40543f"],
  omnitab: ["#8b9cb0", "#3c4a5e"],
  ztionix: ["#a3a0a0", "#4d4a4c"],
  zlib: ["#7f9aa8", "#34505f"],
  noteai: ["#b3a489", "#62553f"],
  packetspy: ["#a58c92", "#573d45"],
};

export function matOf(p: Project): CSSProperties {
  const [a, b] = MAT[p.slug] ?? ["#8f8f8f", "#444"];
  return { background: `linear-gradient(145deg, ${a}, ${b})` };
}

export function neighbors(slug: string): { prev: Project; next: Project } {
  const i = SORTED.findIndex((p) => p.slug === slug);
  const n = SORTED.length;
  return { prev: SORTED[(i - 1 + n) % n], next: SORTED[(i + 1) % n] };
}

export function primaryLink(p: Project): ProjectLink | null {
  return p.links.find((l) => l.label !== "GitHub" && !l.label.includes("Ko-fi")) ?? null;
}

export function repoLink(p: Project): ProjectLink | null {
  return p.links.find((l) => l.label === "GitHub") ?? null;
}

export function otherLinks(p: Project): ProjectLink[] {
  const primary = primaryLink(p);
  const repo = repoLink(p);
  return p.links.filter((l) => l !== primary && l !== repo);
}

/** Short label for a primary action ("Download", "Live demo", ...). */
export function shortLabel(l: ProjectLink): string {
  const s = l.label.toLowerCase();
  if (s === "download on github") return "Download";
  if (s.startsWith("download on")) return "Get it on Modrinth";
  if (s.startsWith("download")) return "Download for Windows";
  if (s.includes("live demo")) return "Live demo";
  if (s.startsWith("view on modrinth")) return "View on Modrinth";
  if (s.startsWith("try")) return "Try it";
  if (s.startsWith("open")) return "Open site";
  if (s.startsWith("visit")) return "Visit site";
  return l.label;
}

/** These tags describe the mod or pack, not a tech stack. */
export function tagsLabel(p: Project): string {
  return ["catzycraft", "chalkline"].includes(p.slug) ? "Tags" : "Built with";
}

export const DISCORD_HREF = "https://discord.gg/cY6Xfc6csX";

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Ander507" },
  { label: "Discord", href: DISCORD_HREF },
  { label: "Instagram", href: "https://www.instagram.com/ander507_/" },
  { label: "itch.io", href: "https://ander507.itch.io/" },
  { label: "Ko-fi", href: "https://ko-fi.com/ander507" },
  { label: "Twitch", href: "https://twitch.tv/Ander507" },
];

// A Discord server invite isn't a personal profile.
export const PROFILE_URLS = SOCIALS.filter((s) => s.href !== DISCORD_HREF).map((s) => s.href);

export interface BioLink {
  label: string;
  href: string;
  handle: string;
  group: "socials" | "work";
}

export const BIO_LINKS: BioLink[] = [
  { label: "Instagram", handle: "@ander507_", href: "https://www.instagram.com/ander507_/", group: "socials" },
  { label: "GitHub", handle: "Ander507", href: "https://github.com/Ander507", group: "socials" },
  { label: "Twitch", handle: "Ander507", href: "https://twitch.tv/Ander507", group: "socials" },
  { label: "Discord", handle: "Server invite", href: DISCORD_HREF, group: "socials" },
  { label: "Ko-fi", handle: "ander507", href: "https://ko-fi.com/ander507", group: "socials" },
  { label: "SnipClip", handle: "Clipboard history for Windows", href: "/projects/snipclip", group: "work" },
  { label: "PacketSpy", handle: "Minecraft packet viewer", href: "/projects/packetspy", group: "work" },
  { label: "Chalkline", handle: "Minecraft planning mod", href: "/projects/chalkline", group: "work" },
  { label: "AuraWatch", handle: "Film, show and music picks", href: "/projects/aurawatch", group: "work" },
  { label: "zlib.lol", handle: "File & link sharing", href: "https://www.zlib.lol/", group: "work" },
  { label: "CatzyCraft", handle: "Minecraft modpack", href: "https://modrinth.com/modpack/catzycraft", group: "work" },
  { label: "itch.io", handle: "ander507.itch.io", href: "https://ander507.itch.io/", group: "work" },
];
