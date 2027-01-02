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
  /** What it runs on, and its license: shown under Details when set. */
  worksWith?: string;
  price?: string;
  /** Short answers to what people ask before they download. */
  notes?: { title: string; text: string }[];
  license?: string;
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
    slug: "chalkline",
    title: "Chalkline",
    subtitle: "Minecraft marking and planning mod",
    href: "https://github.com/Ander507/Chalkline/releases",
    category: "minecraft",
    external: true,
    status: "Beta",
    description: "Mark blocks and plan routes in Minecraft.",
    longDescription:
      "Chalkline is a client-side mod for Fabric and NeoForge that lets you draw on the Minecraft world. It was made for planning traps, and works just as well for builds, farms and parkour. It only shows what you placed yourself, and never looks for players, traps, ores or containers.",
    worksWith: "Minecraft 1.21 to 1.21.11 and 26.1 to 26.4.1, on Fabric or NeoForge",
    price: "Free",
    license: "MIT, open source",
    notes: [
      {
        title: "What beta means",
        text: "This is 1.0.0-rc.1, the last step before the finished 1.0. It was tested in singleplayer on Windows, on every Minecraft version listed here. Servers and other mods are not tested yet.",
      },
      {
        title: "Where to download it",
        text: "On CurseForge and GitHub. Modrinth is still reviewing it, so that page isn't open yet. On Fabric you also need Fabric API.",
      },
      {
        title: "Where your marks are saved",
        text: "In the config/chalkline folder, not in your world. If you remove the mod, your world stays the same.",
      },
    ],
    tags: ["Minecraft Mod", "Fabric", "NeoForge"],
    className: "chalkline",
    coverImage: "/docs/chalkline/example.webp",
    screenshots: [
      { src: "/docs/chalkline/example.webp", alt: "A small trap in Minecraft marked with coloured outlines, numbers, labels and a route" },
      { src: "/docs/chalkline/waypoints.webp", alt: "Chalkline waypoints in the world" },
      { src: "/docs/chalkline/wheel.webp", alt: "The Chalkline wheel for switching styles" },
    ],
    features: [
      "Marks on blocks, faces and points, with symbols, numbers and labels",
      "Routes from point to point",
      "Sequences: a plan you step through with a key",
      "Waypoints with the distance on screen",
      "Runs in your client only, and sends nothing to the server",
    ],
    year: "2026",
    links: [
      { label: "Download on GitHub", href: "https://github.com/Ander507/Chalkline/releases", external: true },
      { label: "View on CurseForge", href: "https://www.curseforge.com/minecraft/mc-mods/chalkline", external: true },
      { label: "GitHub", href: "https://github.com/Ander507/Chalkline", external: true },
      { label: "Read the docs", href: "/docs/chalkline" },
    ],
  },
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
    description: "Turn normal English into brainrot, and back again.",
    longDescription:
      "Ztionix is where I put small web experiments. The one there now is the Sakovajo translator: type normal English and it turns it into brainrot, or the other way round. There is also a dictionary with all the words it knows. It is just for fun.",
    tags: ["Next.js", "React", "Vercel"],
    className: "ztionix",
    coverImage: "/projects/ztionix/cover.png",
    screenshots: [
      { src: "/projects/ztionix/translator.webp", alt: "The Sakovajo translator" },
      { src: "/projects/ztionix/home.webp", alt: "The Ztionix home page" },
    ],
    features: [
      "Translates English to Sakovajo, my brainrot dialect",
      "Works in both directions",
      "A dictionary with every word it knows",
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
      { src: "/projects/zlib/home.webp", alt: "The zlib.lol home page" },
      { src: "/projects/zlib/link.webp", alt: "A link that is ready to share" },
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
    status: "Released",
    description: "Inspect Minecraft network packets in your browser.",
    longDescription:
      "PacketSpy shows every network packet Minecraft sends and receives, live in your browser. Press F12 in the game to open it. You can search, filter by direction, type or player, and open a packet to see its fields as JSON. The Items tab follows items with a hidden ID and warns about possible duplicates. I made it for people who write mods or run servers and want to see why something goes wrong. It runs only in your client, and works in singleplayer and on servers.",
    worksWith: "Minecraft 1.21 to 1.21.11 and 26.1 to 26.4.1, on Fabric and most of these on NeoForge",
    price: "Free",
    license: "MIT, open source",
    notes: [
      {
        title: "Open the page first",
        text: "Packets are only captured while the web page is open, or while the MCP server for AI tools is on. Open it before the thing you want to see happens, or you will miss it.",
      },
    ],
    tags: ["Minecraft Mod", "Java", "WebSockets"],
    className: "packetspy",
    coverImage: "/docs/packetspy/player.webp",
    screenshots: [
      { src: "/docs/packetspy/player.webp", alt: "PacketSpy showing only the packets about one player" },
      { src: "/docs/packetspy/items.webp", alt: "The Items tab with a possible duplicate and the history of the item" },
      { src: "/docs/packetspy/search.webp", alt: "Searching for elytra inside the packets" },
      { src: "/docs/packetspy/test.webp", alt: "What was gained and lost during a test recording" },
      { src: "/docs/packetspy/tooltip.webp", alt: "An item tooltip in Minecraft with its hidden ID" },
      { src: "/projects/packetspy/phone.webp", alt: "PacketSpy on a phone" },
    ],
    features: [
      "Live list of packets in and out",
      "Search names or inside the packets, and filter by direction, category and player",
      "Items tab with item history, possible duplicate warnings and test recordings",
      "Packet fields as JSON, with nested data if you turn on Deep inspection",
      "Mute the noisy packets, save the rest and open them again later",
    ],
    year: "2025",
    links: [
      { label: "View on Modrinth", href: "https://modrinth.com/mod/packet-spy", external: true },
      { label: "GitHub", href: "https://github.com/Ander507/PacketSpy", external: true },
      { label: "Read the docs", href: "/docs/packetspy" },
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
    subtitle: "Clipboard history and screen capture for Windows",
    href: "https://github.com/Ander507/SnipClip/releases/latest",
    category: "stardance",
    external: true,
    status: "Released",
    description: "Find anything you copied, take screenshots and record your screen on Windows.",
    longDescription:
      "SnipClip remembers what you copy on Windows, so you can search for it and use it again later. It also takes screenshots you can draw on, records your screen and copies text out of images. Your history is saved on your own PC, with no account and no tracking, and you can encrypt it with a password. Version 2 has a new look, four ways to browse your clips and instant replay.",
    worksWith: "Windows 10 and 11",
    price: "Free",
    license: "MIT, open source",
    notes: [
      {
        title: "How to install it",
        text: "Press Download and take the portable .zip under Assets. Unzip it and start SnipClip.exe. Prefer an installer? Take the .msi. Windows may show a warning, because the files aren't signed with a paid certificate, and some antivirus programs currently flag the setup .exe. That is a false positive I have reported, so skip that file for now.",
      },
      {
        title: "Your data and passwords",
        text: "Your history is a file on your own PC. Copies from common password managers are skipped. The history is only encrypted if you set a password, and recordings are never encrypted. If you forget the password, nobody can get the history back.",
      },
      {
        title: "Coming from version 1",
        text: "Version 1 can't open pictures saved by version 2, so keep a copy of your library if you might go back. If you used a password, set it again to encrypt your history. The docs show how to do both.",
      },
    ],
    tags: ["Tauri", "Rust", "React"],
    className: "snipclip",
    coverImage: "/projects/snipclip/cover.png",
    screenshots: [
      { src: "/docs/snipclip/wall.webp", alt: "The SnipClip library in Wall view, with copied text, links, code and pictures as tiles" },
      { src: "/docs/snipclip/popup.webp", alt: "The clipboard popup with pinned and recent clips" },
      { src: "/docs/snipclip/popup-oled.webp", alt: "The same popup in the OLED Black theme" },
      { src: "/docs/snipclip/search.webp", alt: "Searching the library, with a preview of the code that was found" },
      { src: "/docs/snipclip/appearance.webp", alt: "The appearance settings with eleven themes and accent colours" },
      { src: "/projects/snipclip/logo.png", alt: "SnipClip app icon" },
    ],
    features: [
      "Searchable history of text, links, code, images and recordings",
      "A clipboard popup over any app",
      "Screenshots with arrows, highlights, blur and blackout",
      "Screen recording to MP4 or GIF, with trimming",
      "Instant replay that saves what just happened, off until you turn it on",
      "Copy text from any image",
    ],
    year: "2026",
    links: [
      {
        label: "Download Windows release",
        href: "https://github.com/Ander507/SnipClip/releases/latest",
        external: true,
      },
      { label: "GitHub", href: "https://github.com/Ander507/SnipClip", external: true },
      { label: "Read the docs", href: "/docs/snipclip" },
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
      "Can't decide what to watch? Choose a format and some genres, or describe your mood, and AuraWatch gives you one main pick with a few alternatives. If you say no, it finds another and doesn't suggest the same one again. It shows where you can watch or listen, too. It's free, and you don't need an account to get picks.",
    tags: ["SvelteKit", "Gemini", "TMDB"],
    className: "aurawatch",
    coverImage: "/projects/aurawatch/cover.png",
    screenshots: [
      { src: "/projects/aurawatch/card.webp", alt: "Song picks based on three artists" },
      { src: "/projects/aurawatch/screenshot-2.png", alt: "The whole page with song picks" },
      { src: "/projects/aurawatch/screenshot-1.png", alt: "The form before you ask for picks" },
    ],
    features: [
      "Films, series, anime, songs, games and books",
      "Find something similar to a title you like",
      "Shows which streaming services have it in your country",
      "Rooms where a group finds something together",
      "Dark and light themes",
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
