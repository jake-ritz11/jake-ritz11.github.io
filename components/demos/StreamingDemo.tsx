"use client";

import { useEffect, useRef, useState } from "react";
import { Button, SegmentedControl, StreamingText } from "@keystone-ui/ui";

const RESPONSE =
  "I found the problem in pagination.ts. The loop starts at 1, so the first page is skipped. " +
  "Checking what else calls firstPage" +
  "\u0000" +
  "\n\nNothing else does. I changed the start to 0 and added a test for the first page. All 14 tests pass.";

/** The response the way a model sends it: a few characters at a time, unevenly, with one long pause. */
function tokens(text: string) {
  const out: { text: string; wait: number }[] = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === "\u0000") {
      out.push({ text: "", wait: 2600 });
      i++;
      continue;
    }
    const size = 2 + ((i * 7) % 5);
    const piece = text.slice(i, i + size).split("\u0000")[0]!;
    out.push({ text: piece, wait: 35 + ((i * 13) % 50) });
    i += piece.length;
  }
  return out;
}

type Mode = "sentences" | "text";

/** Keystone's StreamingText, with the live region's contents written out underneath. */
export function StreamingDemo() {
  const [text, setText] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [mode, setMode] = useState<Mode>("sentences");
  const [heard, setHeard] = useState<string[]>([]);
  const [updates, setUpdates] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Read from the live region itself, so the list shows what a screen reader is given.
  useEffect(() => {
    const element = root.current;
    const region = element?.querySelector("[aria-live]");
    if (!element || !region) return;
    const observer = new MutationObserver((records) => {
      if (records.some((r) => !region.contains(r.target))) setUpdates((n) => n + 1);
      if (!records.some((r) => region.contains(r.target))) return;
      const said = region.textContent?.trim();
      if (said) setHeard((h) => [...h, said]);
    });
    observer.observe(element, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const start = () => {
    clearTimeout(timer.current);
    setText("");
    setHeard([]);
    setUpdates(0);
    setStreaming(true);
    const queue = tokens(RESPONSE);
    let i = 0;
    const step = () => {
      const token = queue[i++];
      if (!token) return setStreaming(false);
      setText((t) => t + token.text);
      timer.current = setTimeout(step, token.wait);
    };
    step();
  };

  const stop = () => {
    clearTimeout(timer.current);
    setStreaming(false);
  };

  return (
    <div className="demo">
      <div className="demo__bar">
        {/* One button whose label changes, so focus stays put when the stream starts and stops. */}
        <Button variant={streaming ? "secondary" : "primary"} size="sm" onClick={streaming ? stop : start}>
          {streaming ? "Stop" : text ? "Play again" : "Play the response"}
        </Button>
        <SegmentedControl<Mode>
          aria-label="What the screen reader is given"
          size="sm"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "sentences", label: "Whole sentences" },
            { value: "text", label: "Every change" },
          ]}
        />
      </div>
      <StreamingText
        ref={root}
        className="demo__stream"
        text={text}
        streaming={streaming}
        announce={mode === "text" ? "off" : "sentences"}
        aria-live={mode === "text" ? "polite" : undefined}
      >
        {text ? undefined : <span className="muted">Nothing yet. Play the response to start the stream.</span>}
      </StreamingText>
      <div className="demo__heard">
        <p className="demo__label">What a screen reader is given</p>
        {mode === "text" ? (
          <p className="muted">
            The whole text is the live region, so all {updates} of its changes so far go to the screen reader, half-finished
            sentences included.
          </p>
        ) : heard.length === 0 ? (
          <p className="muted">Nothing announced yet.</p>
        ) : (
          <ol>
            {heard.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
