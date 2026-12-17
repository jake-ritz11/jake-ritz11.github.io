"use client";

import { useEffect, useRef, useState } from "react";
import { QUESTION_SITE } from "@/content/site";

type View = "card" | "phone";

/** Question sets on the demos page that the study frames. */
type QuestionSet = "design" | "build" | "ship" | "charts" | "type" | "layout" | "copy" | "color";

/** The demos' page; a local copy can stand in while developing. */
const DEMOS = process.env.NEXT_PUBLIC_QUESTION_DEMOS ?? `${QUESTION_SITE}study/demos/`;

/** Drawn proportions, used until the frame reports the height of what it draws. */
const RATIO: Record<View, string> = { card: "720 / 470", phone: "414 / 868" };

function pageTheme(): "light" | "dark" {
  const t = document.documentElement.getAttribute("data-theme");
  if (t === "light" || t === "dark") return t;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/**
 * One card framed from the demos, so the study and the demos are one build: today's card, or the redesign with `redesign`.
 * It follows the page's theme.
 */
function CardFrame({
  view,
  set,
  q,
  title,
  redesign = false,
}: {
  view: View;
  set: QuestionSet;
  q: number;
  title: string;
  redesign?: boolean;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const frame = ref.current;
    const send = () => frame?.contentWindow?.postMessage({ qcTheme: pageTheme() }, new URL(DEMOS).origin);
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame?.contentWindow) return;
      const h = (e.data as { qcHeight?: unknown } | null)?.qcHeight;
      if (typeof h === "number" && h > 0) setHeight(h);
    };
    frame?.addEventListener("load", send);
    addEventListener("message", onMessage);
    const watch = new MutationObserver(send);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", send);
    // The frame may have loaded before this ran; asking now brings its theme in line and its height back.
    send();
    return () => {
      frame?.removeEventListener("load", send);
      removeEventListener("message", onMessage);
      watch.disconnect();
      scheme.removeEventListener("change", send);
    };
  }, []);

  return (
    <iframe
      ref={ref}
      className={`qab__frame qab__frame--${view}`}
      src={`${DEMOS}?embed=${view}&set=${set}&q=${q}${redesign ? "&side=b" : ""}`}
      title={title}
      loading="lazy"
      style={height ? { height } : { aspectRatio: RATIO[view] }}
    />
  );
}

/** One screenshot of today's card, taken with one option picked. */
export type TodayShot = { label: string; src: string };

/**
 * Today's card as screenshots from Claude Code, one per option; hovering or tapping an option's name shows its
 * screenshot, as hovering the option does in the app.
 */
function TodayShots({ shots, title }: { shots: TodayShot[]; title: string }) {
  const [on, setOn] = useState(0);
  return (
    <div className="qab__shots">
      <div className="qab__shot">
        {shots.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.src}
            src={s.src}
            alt={`Today: ${title}, with ${s.label} picked`}
            className={i === on ? "is-on" : undefined}
            aria-hidden={i !== on}
            loading="lazy"
          />
        ))}
      </div>
      {shots.length > 1 && (
        <div className="qab__picks" role="group" aria-label="Show the screenshot with this option picked">
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              className="qab__pick"
              aria-pressed={i === on}
              onMouseEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
              onClick={() => setOn(i)}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * One comparison: today's card and the redesign side by side on a stage, labelled, with a caption that says what
 * the redesign changes.
 */
export function QuestionCompare({
  view,
  set,
  q,
  hint,
  title,
  redesign,
  today,
}: {
  view: View;
  set: QuestionSet;
  q: number;
  hint: string;
  title: string;
  redesign: string;
  /** Screenshots of the real card; without them, today's card is rebuilt in the frame. */
  today?: TodayShot[];
}) {
  return (
    <div className="demo qab">
      <p className="demo__note muted">{hint}</p>
      <div className={`qab__stage qab__stage--${view}`}>
        <section className="qab__side" aria-label="Today">
          <p className="eyebrow">Today</p>
          {today ? (
            <TodayShots shots={today} title={title} />
          ) : (
            <CardFrame view={view} set={set} q={q} title={`Today: ${title}`} />
          )}
        </section>
        <section className="qab__side" aria-label="Redesign">
          <p className="eyebrow">Redesign</p>
          <CardFrame view={view} set={set} q={q} title={`Redesign: ${title}`} redesign />
        </section>
      </div>
      <p className="qab__caption">In the redesign, {redesign}</p>
    </div>
  );
}
