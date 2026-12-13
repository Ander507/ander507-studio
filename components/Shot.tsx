import Image from "next/image";
import type { CSSProperties } from "react";
import { meta } from "@/lib/content";

interface Props {
  src: string;
  alt: string;
  /** cover: fills its box using the image's focal crop. natural: real size at most, never stretched. */
  mode?: "cover" | "natural";
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export default function Shot({ src, alt, mode = "cover", sizes = "100vw", priority, className }: Props) {
  const m = meta(src);
  if (mode === "cover") {
    const style = {
      "--fx": m.fx ?? "50%",
      "--fy": m.fy ?? "50%",
      "--zoom": m.zoom ?? 1,
    } as CSSProperties;
    return (
      <span className={`shot shot-cover ${className ?? ""}`} style={style}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={m.w}
      height={m.h}
      sizes={sizes}
      priority={priority}
      className={`shot shot-natural ${className ?? ""}`}
      style={{ "--w": `${m.w}px` } as CSSProperties}
    />
  );
}
