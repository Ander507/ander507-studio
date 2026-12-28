import { Geist } from "next/font/google";
import { BookOpen, LayoutGrid, Mail, Moon, Sun, User } from "lucide-react";
import Link from "next/link";
import { LightboxHost } from "./Lightbox";
import Mark from "./Mark";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import "@/app/site.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

/**
 * A frosted bar on top and one sheet of frosted glass under it, with slow window light behind both.
 * On phones the sheet goes away and the menu becomes a frosted bar at the bottom (app/site.css).
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`site ${sans.variable}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="room" aria-hidden="true"><i /><i /><i /><i /></div>
      <header className="masthead">
        <div className="masthead-in">
          <Link href="/" className="brand"><Mark />Ander507</Link>
          <nav aria-label="Main">
            <ul>
              <li><NavLink href="/"><LayoutGrid aria-hidden="true" size={21} />Work</NavLink></li>
              <li><NavLink href="/bio"><User aria-hidden="true" size={21} />Bio</NavLink></li>
              <li><NavLink href="/docs"><BookOpen aria-hidden="true" size={21} />Docs</NavLink></li>
              <li><NavLink href="/contact"><Mail aria-hidden="true" size={21} />Contact</NavLink></li>
            </ul>
          </nav>
          <ThemeToggle
            className="theme-toggle"
            toLight={<><Sun aria-hidden="true" size={19} /><span className="sr-only">light theme</span></>}
            toDark={<><Moon aria-hidden="true" size={19} /><span className="sr-only">dark theme</span></>}
          />
        </div>
      </header>
      <div className="pane">
        {children}
        <footer className="foot">
          <span>© 2026 Ander507.dev</span>
          <span>Fueled by White Monster.</span>
        </footer>
      </div>
      <LightboxHost />
    </div>
  );
}
