import { previewImage } from "@/lib/og";

export const runtime = "edge";
export const alt = "Hi, I’m Anders. Windows utilities, web apps and Minecraft mods.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return previewImage(size);
}
