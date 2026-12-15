"use client";

import { Badge, Button, SegmentedControl } from "@keystone-ui/ui";
import { useEffect, useRef, useState } from "react";

type Motion = "full" | "reduced";
type Phase = "idle" | "running" | "done";

const STEPS = ["Read index.html", "Searched for “href=” in index.html", "Edited index.html (+1 −1)"];
const STEP_MS = 1100;

/**
 * The agent app's four motion rules on a short fake run. With full motion, a row slides in when it arrives
 * and the status dot pulses while the agent works; with reduced motion, nothing moves, and a "New" mark and
 * the status words carry the same information.
 */
export function MotionDemo() {
  const [motion, setMotion] = useState<Motion>("full");
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const start = () => {
    clear();
    setShown(0);
    setPhase("running");
    STEPS.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setShown(i + 1), STEP_MS * (i + 1)));
    });
    timers.current.push(window.setTimeout(() => setPhase("done"), STEP_MS * (STEPS.length + 1)));
  };

  const reduced = motion === "reduced";

  return (
    <div className={reduced ? "demo motion motion--reduced" : "demo motion"}>
      <div className="demo__bar">
        <Button size="sm" onClick={start}>
          {phase === "idle" ? "Start a run" : "Run again"}
        </Button>
        <SegmentedControl
          aria-label="Motion"
          size="sm"
          value={motion}
          onValueChange={(v) => setMotion(v === "reduced" ? "reduced" : "full")}
          options={[
            { value: "full", label: "Full motion" },
            { value: "reduced", label: "Reduced" },
          ]}
        />
        {phase === "running" ? (
          <Badge tone="accent" dot pulse={!reduced}>
            Working
          </Badge>
        ) : phase === "done" ? (
          <Badge tone="success" dot>
            Done
          </Badge>
        ) : (
          <Badge>Idle</Badge>
        )}
      </div>
      <ol className="motion__rows" aria-live="polite" aria-label="What the agent did">
        {STEPS.slice(0, shown).map((step, i) => (
          <li key={step} className="motion__row">
            {step}
            {reduced && i === shown - 1 && phase === "running" ? <Badge tone="accent">New</Badge> : null}
          </li>
        ))}
        {shown === 0 ? <li className="muted motion__empty">Start a run to see the agent work.</li> : null}
      </ol>
    </div>
  );
}
