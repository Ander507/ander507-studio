import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import TopBar from "@/components/docs/TopBar";
import { getProjects } from "@/lib/docs";
import "./docs.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--docs-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--docs-mono", display: "swap" });

export const revalidate = 86400;

/** The documentation has its own shell: full width, one bar on top and the page tree on the left. */
export default async function DocsLayout({ children }: { children: React.ReactNode }) {
  const projects = await getProjects();
  return (
    <div className={`docs ${sans.variable} ${mono.variable}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <TopBar projects={projects.map(({ slug, name, url, groups }) => ({
        slug, name, url,
        groups: groups.map((g) => ({ id: g.id, title: g.title, pages: g.pages.map((p) => ({ url: p.url, title: p.title })) })),
      }))} />
      {children}
    </div>
  );
}
