"use client";

import { useState } from "react";
import { Button, Popover } from "@keystone-ui/ui";

/** The five dots of the R mark, at rest, from the studio's vector file. */
const DOTS: [number, number][] = [
  [6.745, 6.745],
  [22.211, 6.745],
  [37.656, 6.745],
  [6.745, 22.054],
  [6.745, 36.998],
];
const SLAB = "M15.381 25.727 29.088 43.741h15.314L30.696 25.727Z";

function Shapes() {
  return (
    <>
      {DOTS.map(([cx, cy], i) => (
        <circle
          key={i}
          className={`ritz-motion__dot ritz-motion__dot--${i + 1}`}
          cx={cx}
          cy={cy}
          r="6.745"
        />
      ))}
      <path className="ritz-motion__slab" d={SLAB} />
    </>
  );
}

// The paused state carries across pages.
let pausedAcrossPages = false;

/**
 * The Ritz Studios R mark in motion: the dots and bar run together into one shape, turn the R on
 * its side, and come back. A blur then an alpha threshold merges shapes where they touch; a crisp
 * copy covers the rest pose so its corners stay sharp.
 */
export function RitzMotion() {
  const [paused, setPaused] = useState(pausedAcrossPages);

  function toggle() {
    pausedAcrossPages = !paused;
    setPaused(pausedAcrossPages);
  }

  return (
    <div className="kinetic ritz-motion" data-paused={paused}>
      <svg
        viewBox="-6 -6 56.4 56"
        role="img"
        aria-label="The Ritz Studios R mark, its dots and bar shifting and merging"
      >
        <defs>
          <filter id="ritz-merge" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" />
          </filter>
        </defs>
        <g className="ritz-motion__goo" filter="url(#ritz-merge)">
          <Shapes />
        </g>
        <g className="ritz-motion__crisp">
          <Shapes />
        </g>
      </svg>
      <div className="ritz-motion__tools">
        <Popover
          className="ritz-motion__about"
          title="About this mark"
          hideTitle
          align="end"
          trigger={
            <Button
              variant="ghost"
              size="sm"
              className="ritz-motion__button"
              aria-label="About this animation"
            >
              ?
            </Button>
          }
        >
          <p>
            This is my studio&apos;s logo. I had fun animating it with CSS
            keyframes and an SVG filter that blurs the shapes and then sharpens
            their edges again, so the dots and the bar merge wherever they
            touch.
          </p>
        </Popover>
        <button
          type="button"
          className="kinetic__toggle ritz-motion__button"
          aria-label={`${paused ? "Resume" : "Pause"} header animation`}
          onClick={toggle}
        >
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="currentColor"
            aria-hidden="true"
          >
            {paused ? (
              <path d="M4 2.5 13 8 4 13.5Z" />
            ) : (
              <path d="M4 3h2.6v10H4zm5.4 0H12v10H9.4z" />
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}
