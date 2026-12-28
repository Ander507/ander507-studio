import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ander507.dev",
    short_name: "Ander507",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [192, 512].map((size) => ({
      src: "/app-icon/" + size,
      sizes: size + "x" + size,
      type: "image/png",
    })),
  };
}
