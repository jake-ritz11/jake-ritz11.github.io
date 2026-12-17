"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A short screen recording in a phone frame. It plays muted on a loop while on screen. With reduced
 * motion, or where the browser blocks autoplay, it stays on its poster and shows controls instead.
 */
export function PhoneClip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(reduce.matches);
    if (reduce.matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      // A browser that blocks autoplay (an iPhone in Low Power Mode) gets the controls instead.
      if (entry?.isIntersecting) video.play().catch(() => setStill(true));
      else video.pause();
    });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      width={720}
      height={1566}
      muted
      loop
      playsInline
      preload="metadata"
      controls={still}
    />
  );
}
