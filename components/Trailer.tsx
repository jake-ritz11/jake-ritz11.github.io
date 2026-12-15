"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A YouTube video that costs nothing until it's wanted: a local poster and a play button, and the
 * privacy-enhanced player only once someone clicks.
 */
export function Trailer({ id, title, poster }: { id: string; title: string; poster: string }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);

  // The button that had focus is gone once the player replaces it; keep keyboard users on the video.
  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  return (
    <div className="trailer">
      {playing ? (
        <iframe
          ref={player}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" className="trailer__play" onClick={() => setPlaying(true)}>
          <img src={poster} alt="" width={1280} height={720} decoding="async" />
          <span className="trailer__label">
            <span className="trailer__icon" aria-hidden="true" />
            Play {title}
          </span>
        </button>
      )}
    </div>
  );
}
