import SiteShell from "@/components/SiteShell";

// Rebuild pages at most once a day, so the age in the copy (lib/age.ts) changes on the birthday.
export const revalidate = 86400;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
