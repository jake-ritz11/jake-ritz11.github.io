"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Popover } from "@keystone-ui/ui";

type Point = [number, number];

/** The five dots of the R mark at rest, from the studio's vector file. */
const DOTS: Point[] = [
  [6.745, 6.745],
  [22.211, 6.745],
  [37.656, 6.745],
  [6.745, 22.054],
  [6.745, 36.998],
];
const SLAB = "M15.381 25.727 29.088 43.741h15.314L30.696 25.727Z";
const TIP = "6.745px 6.745px";
const MIDDLE = "22.2px 22px";
const REST_MS = 2600;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

type Parts = {
  svg: SVGSVGElement;
  mark: SVGGElement;
  dots: SVGCircleElement[];
  slab: SVGPathElement;
  incoming: SVGCircleElement;
  ring: SVGCircleElement;
};

const move = (x: number, y: number) => `translate(${x}px, ${y}px)`;

/** One short move: it starts and ends on the R at rest, so any move can follow any other. */
type Move = { name: string; play: (p: Parts) => Animation[] };

// The dots in the order a hand draws the R: up the stem, then along the top.
const DRAW_ORDER = [4, 3, 0, 1, 2];

const trace: Move = {
  name: "trace",
  play: ({ dots, slab }) => [
    ...DRAW_ORDER.map((d, i) =>
      dots[d]!.animate(
        [
          { transform: "scale(1)", offset: 0 },
          { transform: "scale(1)", offset: 0.04 + i * 0.03 },
          { transform: "scale(0)", offset: 0.16 + i * 0.03 },
          { transform: "scale(0)", offset: 0.42 + i * 0.06 },
          { transform: "scale(1.12)", offset: 0.5 + i * 0.06 },
          { transform: "scale(1)", offset: 0.56 + i * 0.06 },
          { transform: "scale(1)", offset: 1 },
        ],
        { duration: 2200, easing: "cubic-bezier(0.2, 0, 0, 1)" },
      ),
    ),
    slab.animate(
      [
        { clipPath: "inset(0 0 0 0)", offset: 0 },
        { clipPath: "inset(0 0 0 0)", offset: 0.12 },
        { clipPath: "inset(0 0 0 100%)", offset: 0.3 },
        { clipPath: "inset(0 100% 0 0)", offset: 0.301 },
        { clipPath: "inset(0 100% 0 0)", offset: 0.8 },
        { clipPath: "inset(0 0 0 0)", offset: 0.95 },
        { clipPath: "inset(0 0 0 0)", offset: 1 },
      ],
      { duration: 2200, easing: "cubic-bezier(0.2, 0, 0, 1)" },
    ),
  ],
};

const ripple: Move = {
  name: "ripple",
  play: ({ dots, slab }) => [
    ...[2, 1, 0, 3, 4].map((d, i) =>
      dots[d]!.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.62)", offset: 0.4 },
          { transform: "scale(1)" },
        ],
        {
          duration: 900,
          delay: i * 100,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        },
      ),
    ),
    slab.animate(
      [
        { transform: "none" },
        { transform: move(2.6, 3.4), offset: 0.4 },
        { transform: "none" },
      ],
      {
        duration: 1000,
        delay: 500,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    ),
  ],
};

// Each dot steps to the next place along the R, from the top right to the foot of the stem.
const STEPS: Point[] = [
  [0, 15.309],
  [-15.466, 0],
  [-15.445, 0],
  [0, 14.944],
];

const conveyor: Move = {
  name: "conveyor",
  play: ({ dots, incoming }) => {
    const timing = { duration: 1800, iterations: 2, easing: EASE };
    const hold = 0.45;
    return [
      ...STEPS.map(([x, y], d) =>
        dots[d]!.animate(
          [
            { transform: "none" },
            { transform: "none", offset: hold },
            { transform: move(x, y) },
          ],
          timing,
        ),
      ),
      dots[4]!.animate(
        [
          { transform: "none" },
          { transform: "none", offset: hold },
          { transform: `${move(0, 12)} scale(0)` },
        ],
        timing,
      ),
      incoming.animate(
        [
          { transform: `${move(12, 0)} scale(0)`, opacity: 1 },
          { transform: `${move(12, 0)} scale(0)`, opacity: 1, offset: hold },
          { transform: "none", opacity: 1 },
        ],
        timing,
      ),
    ];
  },
};

const drop: Move = {
  name: "drop",
  play: ({ dots, slab }) => [
    ...dots.map((dot, i) =>
      dot.animate(
        [
          {
            transform: "none",
            opacity: 1,
            easing: "cubic-bezier(0.5, 0, 0.75, 0)",
          },
          { transform: move(0, -40), opacity: 0, offset: 0.2 },
          {
            transform: move(0, -40),
            opacity: 0,
            offset: 0.42,
            easing: "cubic-bezier(0.5, 0, 1, 0.5)",
          },
          {
            transform: "none",
            opacity: 1,
            offset: 0.58,
            easing: "cubic-bezier(0, 0.5, 0.5, 1)",
          },
          {
            transform: move(0, -4),
            offset: 0.66,
            easing: "cubic-bezier(0.5, 0, 1, 0.5)",
          },
          { transform: "none", opacity: 1, offset: 0.74 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 2200, delay: i * 80, easing: "linear" },
      ),
    ),
    slab.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: move(14, 18), opacity: 0, offset: 0.2 },
        { transform: move(14, 18), opacity: 0, offset: 0.62 },
        { transform: "none", opacity: 1, offset: 0.84 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 2200, delay: 400, easing: "cubic-bezier(0.2, 0, 0, 1)" },
    ),
  ],
};

const launch: Move = {
  name: "launch",
  play: ({ mark }) => {
    mark.style.transformOrigin = MIDDLE;
    return [
      mark.animate(
        [
          { transform: "none", easing: "cubic-bezier(0.3, 0, 0.2, 1)" },
          { transform: move(5, 5), offset: 0.24 },
          {
            transform: move(5, 5),
            offset: 0.3,
            easing: "cubic-bezier(0.6, 0, 1, 0.6)",
          },
          { transform: move(-70, -70), opacity: 1, offset: 0.42 },
          { transform: move(-70, -70), opacity: 0, offset: 0.421 },
          { transform: move(60, 60), opacity: 0, offset: 0.55 },
          {
            transform: move(60, 60),
            opacity: 1,
            offset: 0.551,
            easing: "cubic-bezier(0.2, 0.9, 0.3, 1.12)",
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 2000 },
      ),
    ];
  },
};

const click: Move = {
  name: "click",
  play: ({ mark, ring }) => {
    const duration = 1700;
    const pressed = move(-2, -2);
    mark.style.transformOrigin = TIP;
    const spread = (at: number) =>
      ring.animate(
        [
          { opacity: 0, transform: "scale(0.6)" },
          { opacity: 1, transform: "scale(0.6)", offset: 0.02 },
          { opacity: 0, transform: "scale(4.2)" },
        ],
        {
          duration: 650,
          delay: duration * at,
          easing: "cubic-bezier(0.2, 0, 0, 1)",
        },
      );
    return [
      mark.animate(
        [
          { transform: "none" },
          { transform: pressed, offset: 0.3 },
          { transform: `${pressed} scale(0.86)`, offset: 0.4 },
          { transform: pressed, offset: 0.48 },
          { transform: `${pressed} scale(0.86)`, offset: 0.56 },
          { transform: pressed, offset: 0.66 },
          { transform: "none" },
        ],
        { duration, easing: "ease-in-out" },
      ),
      spread(0.4),
      spread(0.56),
    ];
  },
};

const dart: Move = {
  name: "dart",
  play: ({ mark }) => {
    mark.style.transformOrigin = TIP;
    const wobble = (deg: number, offset: number) => ({
      transform: `rotate(${deg}deg)`,
      offset,
      easing: "ease-in-out",
    });
    return [
      mark.animate(
        [
          { transform: "none", opacity: 1 },
          { transform: "scale(0.9)", opacity: 0, offset: 0.1 },
          { transform: move(60, 60), opacity: 0, offset: 0.16 },
          {
            transform: move(60, 60),
            opacity: 1,
            offset: 0.161,
            easing: "cubic-bezier(0.5, 0, 1, 1)",
          },
          { transform: "none", offset: 0.3, easing: "ease-out" },
          wobble(8, 0.4),
          wobble(-5.5, 0.5),
          wobble(3.5, 0.6),
          wobble(-2, 0.7),
          wobble(0.8, 0.8),
          { transform: "none", opacity: 1 },
        ],
        { duration: 2200 },
      ),
    ];
  },
};

// The R points up and to the left; a turn of -45deg points it left. The point move flies the mark,
// shrunk, to just right of the name, points at it, taps twice and flies back.
const POINT_SCALE = 0.6;
const POINT_GAP_PX = 14;

const point: Move = {
  name: "point",
  play: ({ svg, mark }) => {
    const name = svg.closest(".intro")?.querySelector("h1");
    if (!name) return [];
    const text = document.createRange();
    text.selectNodeContents(name);
    const target = text.getBoundingClientRect();
    const box = svg.getBoundingClientRect();
    const px = box.width / 56.4;
    // Screen position of the top-left dot's centre, which the move turns and scales about.
    const tipX = box.left + (DOTS[0]![0] + 6) * px;
    const tipY = box.top + (DOTS[0]![1] + 6) * px;
    const goalX = target.right + POINT_GAP_PX + 6.745 * POINT_SCALE * px;
    const goalY = target.top + target.height / 2;
    const dx = (goalX - tipX) / px;
    const dy = (goalY - tipY) / px;

    mark.style.transformOrigin = TIP;
    const pose = (x: number, y: number, deg: number, scale: number) =>
      `${move(x, y)} rotate(${deg}deg) scale(${scale})`;
    const rest = pose(0, 0, 0, 1);
    const there = pose(dx, dy, -45, POINT_SCALE);
    const tap = pose(dx - 3, dy, -45, POINT_SCALE);
    return [
      mark.animate(
        [
          { transform: rest },
          { transform: there, offset: 0.3 },
          { transform: tap, offset: 0.37 },
          { transform: there, offset: 0.44 },
          { transform: tap, offset: 0.51 },
          { transform: there, offset: 0.58 },
          { transform: there, offset: 0.68 },
          { transform: rest },
        ],
        { duration: 3200, easing: "cubic-bezier(0.5, 0, 0.3, 1)" },
      ),
    ];
  },
};

const MOVES: Move[] = [
  trace,
  launch,
  ripple,
  click,
  conveyor,
  dart,
  drop,
  point,
];

// The paused state and the next move carry across pages.
let pausedAcrossPages = false;
let nextMove = 0;

/**
 * The Ritz Studios R mark. It rests, plays one short move, rests again and plays the next, through
 * eight that take turns. The pause button freezes it wherever it is.
 */
export function RitzMotion() {
  const [paused, setPaused] = useState(pausedAcrossPages);
  const pausedRef = useRef(paused);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    pausedRef.current = paused;
    for (const a of svg.current?.getAnimations({ subtree: true }) ?? []) {
      if (paused) a.pause();
      else a.play();
    }
  }, [paused]);

  useEffect(() => {
    const el = svg.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const parts: Parts = {
      svg: el,
      mark: el.querySelector<SVGGElement>(".ritz-motion__mark")!,
      dots: [...el.querySelectorAll<SVGCircleElement>(".ritz-motion__dot")],
      slab: el.querySelector<SVGPathElement>(".ritz-motion__slab")!,
      incoming: el.querySelector<SVGCircleElement>(".ritz-motion__in")!,
      ring: el.querySelector<SVGCircleElement>(".ritz-motion__ring")!,
    };
    let alive = true;

    async function run(animations: Animation[]) {
      if (pausedRef.current) animations.forEach((a) => a.pause());
      await Promise.all(animations.map((a) => a.finished));
    }

    (async () => {
      try {
        while (alive) {
          // An empty animation times the rest, so the pause button holds it like any move.
          await run([
            el.animate([{ opacity: 1 }, { opacity: 1 }], { duration: REST_MS }),
          ]);
          const m = MOVES[nextMove]!;
          nextMove = (nextMove + 1) % MOVES.length;
          el.dataset.move = m.name;
          await run(m.play(parts));
          delete el.dataset.move;
        }
      } catch {
        // Unmounting cancels the running animations, which rejects their finished promises.
      }
    })();

    return () => {
      alive = false;
      el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    };
  }, []);

  function toggle() {
    pausedAcrossPages = !paused;
    setPaused(pausedAcrossPages);
  }

  return (
    <div className="kinetic ritz-motion" data-paused={paused}>
      <svg
        ref={svg}
        viewBox="-6 -6 56.4 56"
        role="img"
        aria-label="The Ritz Studios R mark"
      >
        <circle className="ritz-motion__ring" cx="0" cy="0" r="4" />
        <g className="ritz-motion__mark">
          {DOTS.map(([cx, cy], i) => (
            <circle
              key={i}
              className="ritz-motion__dot"
              cx={cx}
              cy={cy}
              r="6.745"
            />
          ))}
          <circle
            className="ritz-motion__in"
            cx={DOTS[2]![0]}
            cy={DOTS[2]![1]}
            r="6.745"
          />
          <path className="ritz-motion__slab" d={SLAB} />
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
            This is my studio&apos;s logo. Every few seconds it plays one of
            eight short moves I made from its own five dots and bar: it draws
            itself, flies off like an arrow, gets clicked like a cursor, and
            points at my name. Each move is a web animation that starts and ends
            on the logo, so they can take turns.
          </p>
        </Popover>
        <button
          type="button"
          className="kinetic__toggle ritz-motion__button"
          aria-label={`${paused ? "Resume" : "Pause"} logo animation`}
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
