"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Link that marks itself aria-current="page" on its own route. */
export default function NavLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  // The greeted home pages are built as /hi/<word> but shown at "/" (lib/greeting.ts).
  const pathname = usePathname().replace(/^\/hi\/.*/, "/");
  const current = pathname === href.split("#")[0] && !href.includes("#");
  const project = href === "/" && pathname.startsWith("/projects/");
  return (
    <Link
      href={href}
      prefetch={href === "/contact" ? false : undefined}
      className={className}
      aria-current={current ? "page" : project || pathname.startsWith(`${href}/`) && href !== "/" ? "location" : undefined}
    >
      {children}
    </Link>
  );
}
