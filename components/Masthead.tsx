import { BookOpen, LayoutGrid, Mail, Moon, Sun, User } from "lucide-react";
import Link from "next/link";
import DocsTab from "./DocsTab";
import Mark from "./Mark";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";

/** The bar of the whole site, documentation included. On phones its menu sits at the bottom of the screen. */
export default function Masthead() {
  return (
    <header className="masthead">
      <div className="masthead-in">
        <Link href="/" className="brand"><Mark />Ander507</Link>
        <nav aria-label="Main">
          <ul>
            <li><NavLink href="/"><LayoutGrid aria-hidden="true" size={21} />Work</NavLink></li>
            <li><NavLink href="/bio"><User aria-hidden="true" size={21} />Bio</NavLink></li>
            <li>
              <NavLink href="/docs"><BookOpen aria-hidden="true" size={21} />Docs</NavLink>
              <DocsTab />
            </li>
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
  );
}
