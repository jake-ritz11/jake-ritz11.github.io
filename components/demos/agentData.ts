import type { DiffViewHunk } from "@keystone-ui/ui";

/** The one-line fix the agent proposes in the demo site: a misspelled About link. */
export const APPROVAL_HUNKS: DiffViewHunk[] = [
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
