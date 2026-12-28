// Shared drawing for the link-preview image and the icons, in the site's own look:
// black, soft window light and Geist. Matches the dark theme in app/site.css.
import { ImageResponse } from "next/og";

type Size = { width: number; height: number };

/**
 * Geist from Google Fonts, cut down to the characters drawn. Satori needs TTF, which Google
 * serves when the request has no browser user agent. Returns null on any failure, so the image
 * still renders in the default font instead of erroring.
 */
async function geist(text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=Geist:wght@500&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

async function image(element: React.ReactElement, text: string, size: Size): Promise<ImageResponse> {
  const data = await geist(text);
  return new ImageResponse(element, {
    ...size,
    ...(data ? { fonts: [{ name: "Geist", data, style: "normal" as const, weight: 500 as const }] } : {}),
  });
}

const TAGLINE = "Windows tools, web apps and Minecraft mods.";
const PREVIEW_TEXT = `Hi, I’m Anders${TAGLINE}ander507.dev`;

/** The 1200 × 630 link preview: the glass sheet with the greeting. */
export function previewImage(size: Size) {
  return image(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 48,
        backgroundColor: "#000",
        backgroundImage:
          "linear-gradient(114deg, #000 8%, #1c1c1c 16%, #1c1c1c 22%, #000 30%, #000 52%, #1c1c1c 60%, #1c1c1c 68%, #000 76%)",
        color: "#f2f2f2",
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          borderRadius: 36,
          border: "2px solid rgba(255,255,255,.14)",
          backgroundColor: "rgba(10,10,10,.6)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 112, lineHeight: 1.1, letterSpacing: -4 }}>Hi, I’m Anders</div>
          <div style={{ fontSize: 42, lineHeight: 1.3, color: "#a3a3a3" }}>{TAGLINE}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34 }}>
          <PixelA width={48} />
          <div>ander507.dev</div>
        </div>
      </div>
    </div>,
    PREVIEW_TEXT,
    size,
  );
}

const A =
  "M192 88H268V119H288V152H303V188H318V225H333V267H347V306H360V331H376V370H275V331H287V291H172V331H185V370H85V331H100V306H113V267H127V225H142V188H158V152H173V119H192ZM217 154H244V186H259V221H272V253H287V291H245V253H188V221H202V186H217Z";

/** The pixel "A", as in components/Mark.tsx. */
function PixelA({ width }: { width: number }) {
  return (
    <svg width={width} height={Math.round(width * 0.969)} viewBox="85 88 291 282">
      <path fill="#faecd7" fillRule="evenodd" d={A} />
      <path fill="#ff8000" d="M249 255H284V290H249Z" />
    </svg>
  );
}

/** The pixel "A" on black, for the favicon and the home-screen icon. */
export function iconImage(size: Size, radius: number) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: radius, backgroundColor: "#000" }}>
        <PixelA width={Math.round(size.width * 0.66)} />
      </div>
    ),
    size,
  );
}
