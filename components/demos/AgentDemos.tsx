"use client";

import { useState } from "react";
import { Badge, Button, DiffView, SegmentedControl, type DiffViewHunk } from "@keystone-ui/ui";

const HUNKS: DiffViewHunk[] = [
  {
    oldStart: 11,
    oldLines: 7,
    newStart: 11,
    newLines: 7,
    lines: [
      { kind: "context", text: '    <a class="logo" href="index.html">Margin</a>', oldLine: 11, newLine: 11 },
      { kind: "context", text: "    <nav>", oldLine: 12, newLine: 12 },
      { kind: "context", text: '      <a href="index.html">Home</a>', oldLine: 13, newLine: 13 },
      { kind: "remove", text: '      <a href="abuot.html">About</a>', oldLine: 14 },
      { kind: "add", text: '      <a href="about.html">About</a>', newLine: 14 },
      { kind: "context", text: '      <a href="#pricing">Pricing</a>', oldLine: 15, newLine: 15 },
      { kind: "context", text: "    </nav>", oldLine: 16, newLine: 16 },
    ],
  },
];

/** The approval step from the agent app: one proposed edit, waiting for a decision. */
export function ApprovalDemo() {
  const [decision, setDecision] = useState<"approved" | "rejected" | null>(null);
  return (
    <div className="demo">
      <DiffView
        path="index.html"
        hunks={HUNKS}
        actions={
          decision ? (
            <>
              <Badge tone={decision === "approved" ? "success" : "danger"} dot>
                {decision === "approved" ? "Approved" : "Rejected"}
              </Badge>
              <Button size="sm" variant="ghost" onClick={() => setDecision(null)}>
                Reset
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="secondary" onClick={() => setDecision("rejected")}>
                Reject
              </Button>
              <Button size="sm" onClick={() => setDecision("approved")}>
                Approve
              </Button>
            </>
          )
        }
      />
      <p className="demo__note muted" aria-live="polite">
        {decision === "approved"
          ? "In the app, the agent's next request goes out only now, with the edit applied."
          : decision === "rejected"
            ? "In the app, the agent reads the rejection, and the optional reason, before its next step."
            : "In the app, the browser holds the agent's next request until this is decided."}
      </p>
    </div>
  );
}

type Visibility = "timeline" | "narrative" | "outcomes";

const RUN: { kind: "read" | "search" | "say" | "edit"; text: string }[] = [
  { kind: "read", text: "Listed the files" },
  { kind: "search", text: "Searched for “href=” in index.html" },
  { kind: "read", text: "Read about.html" },
  { kind: "say", text: "The About link points to abuot.html, but the page is about.html. That's a typo, so the link 404s." },
  { kind: "edit", text: "Edited index.html (+1 −1)" },
  { kind: "say", text: "Fixed. The About link now opens the About page." },
];

function rows(mode: Visibility) {
  if (mode === "timeline") return RUN.map((r) => ({ ...r, tool: r.kind === "read" || r.kind === "search" }));
  if (mode === "outcomes") return RUN.filter((r) => r.kind === "say" || r.kind === "edit").map((r) => ({ ...r, tool: false }));
  // Narrative: consecutive reads and searches fold into one line.
  const out: { kind: string; text: string; tool: boolean }[] = [];
  let reads = 0;
  let searches = 0;
  const flush = () => {
    if (!reads && !searches) return;
    const parts = [reads ? `Read ${reads} file${reads > 1 ? "s" : ""}` : "", searches ? `searched ${searches === 1 ? "once" : `${searches} times`}` : ""];
    out.push({ kind: "summary", text: parts.filter(Boolean).join(" and "), tool: true });
    reads = 0;
    searches = 0;
  };
  for (const r of RUN) {
    if (r.kind === "read") reads++;
    else if (r.kind === "search") searches++;
    else {
      flush();
      out.push({ ...r, tool: false });
    }
  }
  flush();
  return out;
}

/** The same short run, under each of the app's three tool-visibility settings. */
export function VisibilityDemo() {
  const [mode, setMode] = useState<Visibility>("timeline");
  const list = rows(mode);
  return (
    <div className="demo">
      <div className="demo__bar">
        <SegmentedControl<Visibility>
          aria-label="Tool visibility"
          size="sm"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "timeline", label: "Timeline" },
            { value: "narrative", label: "Narrative" },
            { value: "outcomes", label: "Outcomes" },
          ]}
        />
        <span className="muted demo__count">
          {list.length} {list.length === 1 ? "row" : "rows"}
        </span>
      </div>
      <ol className="run" aria-label={`The run, shown as ${mode}`}>
        {list.map((r, i) => (
          <li key={`${mode}-${i}`} className={r.tool ? "run__tool" : r.kind === "edit" ? "run__edit" : "run__say"}>
            {r.text}
          </li>
        ))}
      </ol>
    </div>
  );
}
