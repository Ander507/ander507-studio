// Shared drawing for the link-preview image and the icons, in the site's own look:
// warm paper, Newsreader, one pink. Matches the light theme in app/site.css.
import { ImageResponse } from "next/og";

export const PAPER = "#faf6f4";
export const INK = "#1e1a1c";
export const INK_2 = "#6b6266";
export const PINK = "#be185d";

type Font = { name: string; data: ArrayBuffer; style: "normal" | "italic"; weight: 400 };

/**
 * Newsreader from Google Fonts, cut down to the characters drawn. Satori needs TTF, which Google
 * serves when the request has no browser user agent. Returns [] on any failure, so the image
 * still renders in the default font instead of erroring.
 */
async function newsreader(text: string): Promise<Font[]> {
  const styles = [
    { style: "normal" as const, axis: "0" },
    { style: "italic" as const, axis: "1" },
  ];
  try {
    return await Promise.all(
      styles.map(async ({ style, axis }) => {
        const url = `https://fonts.googleapis.com/css2?family=Newsreader:ital@${axis}&text=${encodeURIComponent(text)}`;
        const css = await (await fetch(url)).text();
        const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
        if (!src) throw new Error("no TTF in Google Fonts response");
        const res = await fetch(src);
        if (!res.ok) throw new Error(`font download failed: ${res.status}`);
        return { name: "Newsreader", data: await res.arrayBuffer(), style, weight: 400 as const };
      }),
    );
  } catch {
    return [];
  }
}

export async function serifImage(
  element: React.ReactElement,
  text: string,
  size: { width: number; height: number },
): Promise<ImageResponse> {
  const fonts = await newsreader(text);
  return new ImageResponse(element, { ...size, ...(fonts.length ? { fonts } : {}) });
}

const TAGLINE = "Windows utilities, web apps and Minecraft mods.";
const PREVIEW_TEXT = `Hi, I’m Anders.${TAGLINE}ander507.dev`;

/** The 1200 × 630 link preview. */
export function previewImage(size: { width: number; height: number }) {
  return serifImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "88px 96px",
        background: PAPER,
        color: INK,
        fontFamily: "Newsreader, Georgia, serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ fontSize: 128, lineHeight: 1, letterSpacing: -4 }}>Hi, I’m Anders.</div>
        <div style={{ fontSize: 44, lineHeight: 1.3, color: INK_2 }}>{TAGLINE}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 64, height: 3, background: PINK }} />
        <div style={{ fontSize: 36, fontStyle: "italic", color: PINK }}>ander507.dev</div>
      </div>
    </div>,
    PREVIEW_TEXT,
    size,
  );
}

/** A pink italic "A" on paper, for the favicon and the home-screen icon. */
export function iconImage(size: { width: number; height: number }, radius: number) {
  return serifImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radius,
        background: PAPER,
        color: PINK,
        fontFamily: "Newsreader, Georgia, serif",
        fontStyle: "italic",
        fontSize: Math.round(size.width * 0.82),
        lineHeight: 1,
        paddingBottom: Math.round(size.width * 0.06),
      }}
    >
      A
    </div>,
    "A",
    size,
  );
}
