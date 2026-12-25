import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: import.meta.dirname,
  // Docs pages revalidate with the rest of the site, so their Markdown has to ship with the server.
  outputFileTracingIncludes: { "/docs/**": ["./content/docs/**"] },
  async rewrites() {
    return [
      { source: "/noteai", destination: "/noteai/index.html" },
    ];
  },
};

export default nextConfig;
