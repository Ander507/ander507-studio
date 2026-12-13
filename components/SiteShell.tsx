import { Newsreader } from "next/font/google";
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

function Colophon({ className }: { className: string }) {
  return (
    <div className={className}>
      <p>Fueled by White Monster.</p>
      <p>© 2026 Ander507.dev</p>
    </div>
  );
}

/** The frame around every page: the rail (a header on small screens), the footer and the screenshot viewer. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`site ${serif.variable}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="shell">
        <header className="rail">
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
                <NavLink href="/contact">Contact</NavLink>
              </li>
            </ul>
          </nav>
          <ThemeToggle
            className="theme-toggle"
            toLight={
              <>
                <span aria-hidden="true">Lights on</span>
                <span className="sr-only">light theme</span>
              </>
            }
            toDark={
              <>
                <span aria-hidden="true">Lights off</span>
                <span className="sr-only">dark theme</span>
              </>
            }
          />
          <Colophon className="colophon colophon--rail" />
        </header>
        <div className="column">
          {children}
          <footer className="foot">
            <Colophon className="colophon" />
          </footer>
        </div>
      </div>
      <LightboxHost />
    </div>
  );
}
