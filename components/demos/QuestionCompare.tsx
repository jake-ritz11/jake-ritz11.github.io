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
}: {
  view: View;
  set: QuestionSet;
  q: number;
  hint: string;
  title: string;
  redesign: string;
}) {
  return (
    <div className="demo qab">
      <p className="demo__note muted">{hint}</p>
      <div className={`qab__stage qab__stage--${view}`}>
        <section className="qab__side" aria-label="Today">
          <p className="eyebrow">Today</p>
          <CardFrame view={view} set={set} q={q} title={`Today: ${title}`} />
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
