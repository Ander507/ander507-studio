export type ProjectCategory = "web" | "minecraft" | "stardance" | "desktop";

export const CATEGORY_LABELS: Record<
  ProjectCategory,
  { short: string; long: string; schemaCategory: string; schemaOS?: string }
> = {
  web: {
    short: "Web App",
    long: "Website & App",
    schemaCategory: "WebApplication",
  },
  minecraft: {
    short: "Minecraft",
    long: "Minecraft",
    schemaCategory: "GameApplication",
  },
  stardance: {
    short: "Stardance HackClub",
    long: "Stardance HackClub",
    schemaCategory: "WebApplication",
  },
  desktop: {
    short: "Desktop",
    long: "Desktop Engineering & Developer Tools",
    schemaCategory: "DesktopApplication",
    schemaOS: "Windows",
  },
};

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  href: string;
  category: ProjectCategory;
  external?: boolean;
  status: string;
  statusColor?: string;
  description: string;
  longDescription: string;
  tags: string[];
  className: string;
  coverImage?: string;
  screenshots: ProjectScreenshot[];
  features: string[];
  year: string;
  links: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    slug: "portsentinel",
    title: "PortSentinel",
    subtitle: "TCP port monitor for Windows",
    href: "https://github.com/Ander507/PortSentinel",
    category: "desktop",
    external: true,
    status: "Online",
    description: "Get alerts when a new app opens a TCP port on Windows.",
    longDescription:
      "PortSentinel is a lightweight Windows system tray utility for developers and sysadmins who need immediate visibility into local TCP listeners (0.0.0.0, 127.0.0.1, IPv6). It diffs current listening ports against a saved baseline, alerts when a background service, Docker container, or untrusted binary opens an unexpected port, and surfaces process command lines, paths, and digital signature status — all without admin elevation. Optional LAN ARP discovery, pause/resume monitoring, and one-click kill with a protected-process blocklist round out the workflow.",
    tags: [".NET 8", "WPF", "C# 12"],
    className: "portsentinel",
    coverImage: "/projects/portsentinel/cover.png",
    screenshots: [
      {
        src: "/projects/portsentinel/screenshot-1.png",
        alt: "PortSentinel listening TCP ports grid with baseline statuses",
      },
      {
        src: "/projects/portsentinel/screenshot-2.png",
        alt: "Digitally signed process shield tooltip",
      },
      {
        src: "/projects/portsentinel/screenshot-3.png",
        alt: "Unsigned or unknown signature shield tooltip",
      },
    ],
    features: [
      "Baseline diffing with Unchanged / New / Closed port states",
      "Async process inspection — command line, path, WMI + iphlpapi caching",
      "Digital signature shields via WinVerifyTrust / X509 checks",
      "Tray monitoring with batched toast alerts and pause/resume",
      "Row actions: open file location, copy localhost, kill process",
      "Glassmorphic Fluent UI with Acrylic on Windows 11",
    ],
    year: "2026",
    links: [
      {
        label: "Download Windows release",
        href: "https://github.com/Ander507/PortSentinel/releases",
        external: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/Ander507/PortSentinel",
        external: true,
      },
      {
        label: "Support on Ko-fi",
        href: "https://ko-fi.com/ander507",
        external: true,
      },
    ],
  },
  {
    slug: "ztionix",
    title: "Ztionix",
    subtitle: "Web experiments and brainrot translator",
    href: "https://www.ztionix.tech/",
    category: "web",
    external: true,
    status: "Online",
    description: "Try web experiments, including a brainrot translator.",
    longDescription:
      "Ztionix is my experimental playground for web utilities and side projects. It bundles secure communication tools, digital experiments, and the Sakovajo Protocol — a chaotic brainrot translator that turns normal text into unhinged internet speak. Built as a living lab where ideas ship fast and break often (on purpose).",
    tags: ["Next.js", "React", "Vercel"],
    className: "ztionix",
    coverImage: "/projects/ztionix/cover.png",
    screenshots: [
      { src: "/projects/ztionix/screenshot-1.png", alt: "Ztionix homepage" },
      { src: "/projects/ztionix/screenshot-2.png", alt: "Sakovajo Protocol translator" },
    ],
    features: [
      "Sakovajo Protocol brainrot translator",
      "Secure communication utilities",
      "Experimental web tools and demos",
      "Deployed on Vercel with Next.js",
    ],
    year: "2025",
    links: [{ label: "Visit Ztionix", href: "https://www.ztionix.tech/", external: true }],
  },
  {
    slug: "zlib",
    title: "zlib.lol",
    subtitle: "File, text and link sharing",
    href: "https://www.zlib.lol/",
    category: "web",
    external: true,
    status: "Online",
    description: "Share files, text and short links that delete themselves.",
    longDescription:
      "Drop in a file, paste some text or shorten a link, and send the short address to someone. You choose when it expires: after 1 hour, 24 hours, 3 days or 7 days. You can also have it deleted after the first read. For files and text you can turn on encryption, which locks them in your browser before they are uploaded. You don't need an account.",
    tags: ["Next.js", "Supabase"],
    className: "zlib",
    coverImage: "/projects/zlib/cover.png",
    screenshots: [
      { src: "/projects/zlib/screenshot-1.png", alt: "zlib.lol homepage" },
      { src: "/projects/zlib/screenshot-2.png", alt: "Link generated" },
      { src: "/projects/zlib/screenshot-3.png", alt: "Shared snippet view" },
    ],
    features: [
      "Optional encryption for files and text",
      "Expires after 1 hour to 7 days, or after the first read",
      "Drag-and-drop file sharing",
      "Short links for long URLs",
    ],
    year: "2025",
    links: [{ label: "Open zlib.lol", href: "https://www.zlib.lol/", external: true }],
  },
  {
    slug: "noteai",
    title: "NoteForge AI",
    subtitle: "PDF to Markdown study notes",
    href: "/noteai",
    category: "web",
    status: "Active",
    statusColor: "#3b82f6",
    description: "Turn lecture slides and PDFs into Markdown study notes.",
    longDescription:
      "NoteForge AI turns messy lecture material into clean, structured study notes. Upload PDFs, slides, images, or raw text and let Gemini process it into Obsidian-ready Markdown with headings, bullet points, and LaTeX math. Built for students who want to spend time learning, not formatting.",
    tags: ["JavaScript", "Gemini API"],
    className: "noteai",
    coverImage: "/projects/noteai/cover.png",
    screenshots: [
      { src: "/projects/noteai/screenshot-1.png", alt: "NoteForge AI upload screen" },
    ],
    features: [
      "Upload PDFs, slides, images, or plain text",
      "Obsidian-ready Markdown output",
      "LaTeX math rendering with KaTeX",
      "Powered by Google Gemini API",
    ],
    year: "2025",
    links: [{ label: "Try NoteForge AI", href: "/noteai" }],
  },
  {
    slug: "packetspy",
    title: "PacketSpy",
    subtitle: "Minecraft packet inspector",
    href: "https://modrinth.com/mod/packet-spy",
    category: "minecraft",
    external: true,
    status: "Online",
    description: "Inspect Minecraft network packets in your browser.",
    longDescription:
      "PacketSpy is a developer-focused Minecraft mod for inspecting network traffic between the client and server. It logs every packet sent and received, then serves a local web dashboard over Java WebSockets so you can browse, filter, and debug protocol data in real time. Essential for modders and server developers who need to see what's actually happening on the wire.",
    tags: ["Minecraft Mod", "Java", "WebSockets"],
    className: "packetspy",
    coverImage: "/projects/packetspy/cover.png",
    screenshots: [
      { src: "/projects/packetspy/screenshot-1.png", alt: "PacketSpy terminal dashboard" },
      { src: "/projects/packetspy/screenshot-2.png", alt: "Packet log with expanded payload" },
    ],
    features: [
      "Real-time packet logging on client",
      "Local web dashboard via WebSockets",
      "Filter and inspect protocol data",
      "Built for mod and server debugging",
    ],
    year: "2025",
    links: [
      { label: "View on Modrinth", href: "https://modrinth.com/mod/packet-spy", external: true },
    ],
  },
  {
    slug: "catzycraft",
    title: "CatzyCraft",
    subtitle: "Multiplayer Minecraft tech modpack",
    href: "https://modrinth.com/modpack/catzycraft",
    category: "minecraft",
    external: true,
    status: "Online",
    description: "Build machines with friends in a Minecraft modpack.",
    longDescription:
      "CatzyCraft is a curated Minecraft modpack that balances goofy fun with serious tech progression. Think silly cat-themed chaos meets Create, storage systems, and quality-of-life mods — tuned for multiplayer sessions with friends. Easy to set up, hard to put down.",
    tags: ["Minecraft Modpack", "Multiplayer", "Tech"],
    className: "catzycraft",
    screenshots: [],
    features: [
      "Balanced mix of fun and tech mods",
      "Optimized for multiplayer",
      "Create and automation progression",
      "One-click install via Modrinth",
    ],
    year: "2025",
    links: [
      {
        label: "Download on Modrinth",
        href: "https://modrinth.com/modpack/catzycraft",
        external: true,
      },
    ],
  },
  {
    slug: "snipclip",
    title: "SnipClip",
    subtitle: "Windows clipboard and screenshot tool",
    href: "https://github.com/Ander507/SnipClip/releases/latest",
    category: "stardance",
    external: true,
    status: "Online",
    description: "Save clipboard history and annotate screenshots on Windows.",
    longDescription:
      "SnipClip is a native desktop utility built for Stardance / Hack Club with Tauri, Rust, and React. It pairs a local SQLite-backed clipboard history vault with a custom screen-snipping tool: translucent region overlay, pen/arrow/highlight/callout tools, true HTML5 canvas pixel blur (no CSS backdrop-filter glitches), mouse-wheel zoom, and middle-click pan. Close hides to the tray; Ctrl+Shift+V toggles the vault and Ctrl+Shift+S starts a snip. Optional launch-at-startup and auto-clear for unpinned history.",
    tags: ["Tauri", "Rust", "React"],
    className: "snipclip",
    coverImage: "/projects/snipclip/cover.png",
    screenshots: [
      { src: "/projects/snipclip/screenshot-1.png", alt: "Clipboard vault — Images filter" },
      { src: "/projects/snipclip/screenshot-2.png", alt: "Region snip selection overlay" },
      { src: "/projects/snipclip/screenshot-3.png", alt: "Settings — startup, hotkeys, vault cleanup" },
      { src: "/projects/snipclip/icon.png", alt: "SnipClip app icon" },
    ],
    features: [
      "Clipboard vault for text, links, and images in SQLite",
      "Region snip with annotation, pixel blur, zoom, and pan",
      "Re-edit screenshots from the vault lightbox",
      "Global hotkeys and system-tray background mode",
      "Auto-clear unpinned history on reboot or schedule",
    ],
    year: "2026",
    links: [
      {
        label: "Download Windows release",
        href: "https://github.com/Ander507/SnipClip/releases/latest",
        external: true,
      },
      { label: "GitHub", href: "https://github.com/Ander507/SnipClip", external: true },
    ],
  },
  {
    slug: "aurawatch",
    title: "AuraWatch",
    subtitle: "Movie, TV and music recommendations",
    href: "https://www.aurawatch.org/",
    category: "stardance",
    external: true,
    status: "Online",
    description: "Find films, shows and music that match your mood.",
    longDescription:
      "AuraWatch is a recommendation concierge built for Stardance / Hack Club. Pick a format, multi-select genres, describe a vibe, or search “similar to…” titles — then get a handful of picks with posters and where-to-watch providers. Dual UI themes (dark minimal or light desktop board), region-aware streaming logos via TMDB, and song listen links via iTunes. Falls back to a curated local catalog when APIs flake.",
    tags: ["SvelteKit", "Gemini", "TMDB"],
    className: "aurawatch",
    coverImage: "/projects/aurawatch/cover.png",
    screenshots: [
      { src: "/projects/aurawatch/screenshot-1.png", alt: "AuraWatch minimal theme" },
      { src: "/projects/aurawatch/screenshot-2.png", alt: "AuraWatch song recommendations" },
    ],
    features: [
      "Movies, series, anime, songs, or all-formats mode",
      "Vibe prompt and similar-title search with live lookup",
      "Region-aware streaming provider logos",
      "Dual themes remembered in localStorage",
      "Gemini + TMDB pipeline with local catalog fallback",
    ],
    year: "2026",
    links: [
      { label: "Open live demo", href: "https://www.aurawatch.org/", external: true },
      { label: "GitHub", href: "https://github.com/Ander507/AuraWatch", external: true },
    ],
  },
  {
    slug: "ztionix-os",
    title: "ZtionixOS",
    subtitle: "Virtual desktop in your browser",
    href: "https://ztionix-os.vercel.app/",
    category: "stardance",
    external: true,
    status: "Online",
    description: "Explore a virtual desktop in a browser tab.",
    longDescription:
      "ZtionixOS is a browser OS built for Stardance / Hack Club: boot into a login screen, then a full desktop with a top bar, dock, and window manager. Apps return plain DOM nodes — no React. There’s a real virtual filesystem in IndexedDB under /home/user, drag-to-import files, dock pin customization, and apps for Files, Terminal, Editor, Browser, Paint, music/video, Writer/Calc/Impress, Snake, Doom, Photo Booth, and more.",
    tags: ["Vite", "TypeScript", "IndexedDB"],
    className: "ztionix-os",
    coverImage: "/projects/ztionix-os/cover.png",
    screenshots: [
      { src: "/projects/ztionix-os/cover.png", alt: "ZtionixOS desktop with open apps" },
    ],
    features: [
      "Draggable/resizable windows with snap and GPU transforms",
      "Persistent VFS in IndexedDB",
      "Dock pins, themes, and wallpaper in Settings",
      "Office-style Writer, Calc, and Impress apps",
      "Doom, Snake, Photo Booth, and other easter eggs",
    ],
    year: "2026",
    links: [
      { label: "Open live demo", href: "https://ztionix-os.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Ander507/ZtionixOS", external: true },
    ],
  },
  {
    slug: "omnitab",
    title: "OmniTab",
    subtitle: "New tab dashboard with Gemini",
    href: "https://omni-tab.vercel.app/",
    category: "stardance",
    external: true,
    status: "Online",
    description: "Search the web, open shortcuts and ask Gemini from a new tab.",
    longDescription:
      "OmniTab replaces the empty new-tab page with an Omni-Bar that searches, opens URLs, or talks to Gemini via slash commands. Speed dial with drag-reorder and bookmark import, a scratchpad for messy code/errors, and optional widgets for clock, weather, focus, BBC news, and quote of the day. No login — everything sticks in localStorage. Shared Gemini keys stay on the server behind /api/gemini with free-tier rotation.",
    tags: ["Vite", "React", "Gemini"],
    className: "omnitab",
    coverImage: "/projects/omnitab/cover.png",
    screenshots: [
      { src: "/projects/omnitab/screenshot-1.png", alt: "OmniTab first-run setup wizard" },
    ],
    features: [
      "Omni-Bar: search, URLs, and Gemini slash commands",
      "Engine picker plus one-shot @engine shortcuts",
      "Draggable speed dial with Ctrl+1–9",
      "Scratchpad and optional ambient widgets",
      "Server-side Gemini key rotation for shared-key mode",
    ],
    year: "2026",
    links: [
      { label: "Open live demo", href: "https://omni-tab.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Ander507/OmniTab", external: true },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECTS.map((project) => project.slug);
}
