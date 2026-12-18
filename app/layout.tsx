import type { Metadata, Viewport } from "next";
import { siteDescription } from "@/lib/age";
import "./globals.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

const TITLE = "Ander507.dev — Windows Tools, Web Apps & Minecraft Mods";

// A function, not a constant, so the age in the description is worked out on every (daily) rebuild.
export function generateMetadata(): Metadata {
  const description = siteDescription();
  return {
    metadataBase: new URL("https://www.ander507.dev"),
    title: { default: TITLE, template: "%s — Ander507.dev" },
    description,
    applicationName: "Ander507.dev",
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "https://www.ander507.dev/",
      siteName: "Ander507.dev",
      title: TITLE,
      description,
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title: TITLE, description },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

// Runs before first paint so a saved light/dark choice never flashes the other theme.
// The key matches THEME_KEY in components/ThemeToggle.tsx.
const themeScript = `try{var t=localStorage.getItem("ander-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
