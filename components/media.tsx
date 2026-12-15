import type { ReactNode } from "react";

interface Size {
  width: number;
  height: number;
}

/** One image per theme; CSS shows the one that matches the page's theme. */
export function ThemedImage({ light, dark, alt, width, height, priority }: Size & { light: string; dark: string; alt: string; priority?: boolean }) {
  const loading = priority ? "eager" : "lazy";
  return (
    <>
      <img className="themed themed--light" src={light} alt={alt} width={width} height={height} loading={loading} decoding="async" />
      <img className="themed themed--dark" src={dark} alt={alt} width={width} height={height} loading={loading} decoding="async" />
    </>
  );
}

/** Pixel art at its native size, scaled up by whole pixels in CSS. */
export function PixelImage({ src, alt, width, height, priority }: Size & { src: string; alt: string; priority?: boolean }) {
  return (
    <img className="pixel" src={src} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} decoding="async" />
  );
}

export function Figure({ caption, children, wide }: { caption?: ReactNode; children: ReactNode; wide?: boolean }) {
  return (
    <figure className={wide ? "figure figure--wide" : "figure"}>
      <div className="figure__frame">{children}</div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
