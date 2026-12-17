"use client";

import { useState, type CSSProperties } from "react";
import { STUDIES_SITE } from "@/content/site";

/** Eight equal arms, the same asterisk as the header mark at a larger size. */
const ARMS =
  "M94 -15 V15 H36.213 L77.075 55.861 L55.861 77.075 L15 36.213 V94 H-15 V36.213 L-55.861 77.075 L-77.075 55.861 L-36.213 15 H-94 V-15 H-36.213 L-77.075 -55.861 L-55.861 -77.075 L-15 -36.213 V-94 H15 V-36.213 L55.861 -77.075 L77.075 -55.861 L36.213 -15 Z";

const SLICES = Array.from({ length: 13 }, (_, i) => i - 6);

// The paused state carries across pages, as on the studies site.
let pausedAcrossPages = false;

/** The interface studies' kinetic mark: thirteen asterisks turning and spreading, with a pause button. */
export function KineticMark() {
  const [paused, setPaused] = useState(pausedAcrossPages);

  function toggle() {
    pausedAcrossPages = !paused;
    setPaused(pausedAcrossPages);
  }

  return (
    <div className="kinetic" data-paused={paused}>
      <a href={`${STUDIES_SITE}#motion`} aria-label="Explore motion and easing in the interface studies">
        <svg viewBox="0 0 310 154" aria-hidden="true" focusable="false">
          <defs>
            <path id="ritz-asterisk" d={ARMS} />
          </defs>
          <g transform="translate(155 77)">
            {SLICES.map((i) => (
              <g key={i} className="slice" style={{ "--i": i } as CSSProperties}>
                <g transform="rotate(-16) scale(.85 .68)">
                  <use href="#ritz-asterisk" />
                </g>
              </g>
            ))}
          </g>
        </svg>
      </a>
      <button
        type="button"
        className="kinetic__toggle"
        aria-label={`${paused ? "Resume" : "Pause"} header animation`}
        onClick={toggle}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M4 2.5 13 8 4 13.5Z" /> : <path d="M4 3h2.6v10H4zm5.4 0H12v10H9.4z" />}
        </svg>
      </button>
    </div>
  );
}
