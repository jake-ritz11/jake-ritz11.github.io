"use client";

import { useEffect, useRef } from "react";
import { QUESTION_SITE } from "@/content/site";

type Device = "desktop" | "phone";

/** The demos' page; a local copy can stand in while developing. */
const DEMOS = process.env.NEXT_PUBLIC_QUESTION_DEMOS ?? `${QUESTION_SITE}study/demos/`;

/** Drawn sizes of the two devices in the demos, which the frame keeps in proportion. */
const SIZE: Record<Device, { w: number; h: number }> = {
  desktop: { w: 820, h: 620 },
  phone: { w: 414, h: 868 },
};

function pageTheme(): "light" | "dark" {
  const t = document.documentElement.getAttribute("data-theme");
  if (t === "light" || t === "dark") return t;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Today's card, framed from the demos so the study and the demos are one build; it follows the page's theme. */
function TodayFrame({ device, set, q, title }: { device: Device; set: "design" | "build"; q: number; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const send = () => ref.current?.contentWindow?.postMessage({ qcTheme: pageTheme() }, new URL(DEMOS).origin);
    const frame = ref.current;
    frame?.addEventListener("load", send);
    const watch = new MutationObserver(send);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", send);
    send();
    return () => {
      frame?.removeEventListener("load", send);
      watch.disconnect();
      scheme.removeEventListener("change", send);
    };
  }, []);

  const { w, h } = SIZE[device];
  return (
    <iframe
      ref={ref}
      className={`qcompare__frame qcompare__frame--${device}`}
      src={`${DEMOS}?embed=${device}&set=${set}&q=${q}`}
      title={title}
      loading="lazy"
      style={{ aspectRatio: `${w} / ${h}` }}
    />
  );
}

/**
 * Today's card beside a slot for the redesign of the same question. Phones sit side by side; desktop windows
 * stack, since side by side each would be drawn at under half size.
 */
export function QuestionCompare({
  device,
  set,
  q,
  title,
  redesign,
}: {
  device: Device;
  set: "design" | "build";
  q: number;
  title: string;
  redesign: string;
}) {
  const { w, h } = SIZE[device];
  return (
    <div className={`demo qcompare qcompare--${device}`}>
      <div className="qcompare__side">
        <p className="demo__label">Today</p>
        <TodayFrame device={device} set={set} q={q} title={`Today: ${title}`} />
      </div>
      <div className="qcompare__side">
        <p className="demo__label">Redesign</p>
        <div className="qcompare__slot" style={{ aspectRatio: `${w} / ${h}` }}>
          <span>Placeholder</span>
          <span className="muted">{redesign}</span>
        </div>
      </div>
    </div>
  );
}
