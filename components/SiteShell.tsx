import { Newsreader } from "next/font/google";
import { BookOpen, LayoutGrid, Mail, Moon, Sun, UserRound } from "lucide-react";
import Link from "next/link";
import { LightboxHost } from "./Lightbox";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import "@/app/site.css";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`site ${serif.variable}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="shell">
        <header className="masthead">
          <Link href="/" className="wordmark">
            Ander507
          </Link>
          <nav aria-label="Main" className="nav">
            <ul>
              <li>
                <NavLink href="/">Work</NavLink>
              </li>
              <li>
                <NavLink href="/bio">Bio</NavLink>
              </li>
              <li>
                <NavLink href="/docs">Docs</NavLink>
              </li>
            </ul>
          </nav>
          <ThemeToggle
            className="theme-toggle"
            toLight={
              <>
                <Sun aria-hidden="true" size={20} />
                <span aria-hidden="true">Lights on</span>
                <span className="sr-only">light theme</span>
              </>
            }
            toDark={
              <>
                <Moon aria-hidden="true" size={20} />
                <span aria-hidden="true">Lights off</span>
                <span className="sr-only">dark theme</span>
              </>
            }
          />
          <Link className="contact-link" href="/contact" prefetch={false}>Contact</Link>
        </header>
        <div className="column">
          {children}
          <footer className="foot">
            <span>© 2026 Ander507.dev</span>
            <span>Fueled by White Monster.</span>
          </footer>
        </div>
      </div>
      <nav className="tabs" aria-label="Main">
        <NavLink href="/"><LayoutGrid aria-hidden="true" />Work</NavLink>
        <NavLink href="/bio"><UserRound aria-hidden="true" />Bio</NavLink>
        <NavLink href="/docs"><BookOpen aria-hidden="true" />Docs</NavLink>
        <NavLink href="/contact"><Mail aria-hidden="true" />Contact</NavLink>
      </nav>
      <LightboxHost />
    </div>
  );
}
