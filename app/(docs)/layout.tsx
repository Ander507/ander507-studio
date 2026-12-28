import { Geist, JetBrains_Mono } from "next/font/google";
import Drawer from "@/components/docs/Drawer";
import SearchHost from "@/components/docs/SearchHost";
import Masthead from "@/components/Masthead";
import { getProjects } from "@/lib/docs";
import "@/app/site.css";
import "./docs.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--docs-mono", display: "swap" });

export const revalidate = 86400;

/** The documentation: the site's own bar, light and glass, with a wider sheet that holds the page tree. */
export default async function DocsLayout({ children }: { children: React.ReactNode }) {
  const projects = await getProjects();
  return (
    <div className={`site docs ${sans.variable} ${mono.variable}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="room" aria-hidden="true"><i /><i /><i /><i /></div>
      <Masthead />
      <div className="doc-pane">
        {children}
        <footer className="foot">
          <span>© 2026 Ander507.dev</span>
          <span>Fueled by White Monster.</span>
        </footer>
      </div>
      <Drawer projects={projects.map(({ slug, name, url, groups }) => ({
        slug, name, url,
        groups: groups.map((g) => ({ id: g.id, title: g.title, pages: g.pages.map((p) => ({ url: p.url, title: p.title })) })),
      }))} />
      <SearchHost />
    </div>
  );
}
