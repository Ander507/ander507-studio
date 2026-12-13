import { iconImage } from "@/lib/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS rounds the corners itself, so this one stays square.
export default function AppleIcon() {
  return iconImage(size, 0);
}
