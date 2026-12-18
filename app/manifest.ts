import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ander507.dev",
    short_name: "Ander507",
    start_url: "/",
    display: "standalone",
    background_color: "#faf6f4",
    theme_color: "#be185d",
    icons: [192, 512].map((size) => ({
      src: "/app-icon/" + size,
      sizes: size + "x" + size,
      type: "image/png",
    })),
  };
}
