import {
  Blocks, Bot, Bug, CircleHelp, Compass, Database, Download, Eye, FileInput, Flag, Hammer, Keyboard, Layers, ListOrdered,
  type LucideIcon, MapPin, MonitorDown, MousePointerClick, Palette, Route, ScrollText, Settings, ShieldCheck, Sparkles, StickyNote, Table2, Timer, Video,
} from "lucide-react";
import Link from "next/link";
import type { DocPage } from "@/lib/docs";

/** Names that can be used as `icon:` in a page's front matter. */
const ICONS: Record<string, LucideIcon> = {
  blocks: Blocks, bot: Bot, bug: Bug, compass: Compass, database: Database, download: Download, eye: Eye, file: FileInput, flag: Flag,
  hammer: Hammer, keyboard: Keyboard, layers: Layers, list: ListOrdered, pin: MapPin, monitor: MonitorDown, click: MousePointerClick,
  palette: Palette, route: Route, scroll: ScrollText, settings: Settings, shield: ShieldCheck, sparkles: Sparkles, note: StickyNote,
  table: Table2, timer: Timer, video: Video,
};

export default function Cards({ pages }: { pages: DocPage[] }) {
  return (
    <ul className="doc-cards">
      {pages.map((p) => {
        const Icon = ICONS[p.icon ?? ""] ?? CircleHelp;
        return (
          <li key={p.url}>
            <Link href={p.url}>
              <Icon aria-hidden="true" size={18} strokeWidth={1.75} />
              <strong>{p.title}</strong>
              <span>{p.description}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
