import type { NextConfig } from "next";
import { GREETINGS } from "./lib/greeting";

const nextConfig: NextConfig = {
  outputFileTracingRoot: import.meta.dirname,
  // Docs pages revalidate with the rest of the site, so their Markdown and pictures have to ship with the server.
  outputFileTracingIncludes: { "/docs/**": ["./content/docs/**", "./public/docs/**"] },
  async rewrites() {
    return {
      // The home page greets some countries in their own language: lib/greeting.ts.
      beforeFiles: GREETINGS.map((g) => ({
        source: "/",
        has: [{ type: "header" as const, key: "x-vercel-ip-country", value: `(?:${g.countries.join("|")})` }],
        destination: `/hi/${g.slug}`,
      })),
      afterFiles: [{ source: "/noteai", destination: "/noteai/index.html" }],
      fallback: [],
    };
  },
};

export default nextConfig;
