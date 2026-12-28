import { Geist } from "next/font/google";
import { LightboxHost } from "./Lightbox";
import Masthead from "./Masthead";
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
      <Masthead />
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
