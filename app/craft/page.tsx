import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ApprovalDemo, VisibilityDemo } from "@/components/demos/AgentDemos";
import { CommandDemo } from "@/components/demos/CommandDemo";
import { MotionDemo } from "@/components/demos/MotionDemo";
import { StreamingDemo } from "@/components/demos/StreamingDemo";
import { KeystonePlayground } from "@/components/KeystonePlayground";
import { KEYSTONE_AGENT, KEYSTONE_DOCS, SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Craft",
  description: "Interface pieces from my projects, running live.",
};

interface Piece {
  name: string;
  line: string;
  from: { title: string; slug: string };
  /** When it first shipped, from the Keystone repo's history. */
  date: string;
  /** Where it runs in production. */
  live: string;
  demo: ReactNode;
}

const KEYSTONE = { title: "Keystone", slug: "keystone" };
const AGENT = { title: "Agent interface", slug: "agent-interface" };

const GROUPS: { title: string; pieces: Piece[] }[] = [
  {
    title: "Agents",
    pieces: [
      { name: "Approval", date: "October 2026", live: KEYSTONE_AGENT, line: "A diff the agent waits on until you decide.", from: AGENT, demo: <ApprovalDemo /> },
      { name: "Visibility", date: "October 2026", live: KEYSTONE_AGENT, line: "One agent run at three levels of detail.", from: AGENT, demo: <VisibilityDemo /> },
      { name: "Motion", date: "October 2026", live: KEYSTONE_AGENT, line: "Status that moves only to say something arrived, runs or finished.", from: AGENT, demo: <MotionDemo /> },
    ],
  },
  {
    title: "Accessibility",
    pieces: [
      {
        name: "Streaming reply", date: "October 2026", live: `${KEYSTONE_DOCS}/components/streaming-text`,
        line: "Streamed text read to a screen reader in whole sentences.",
        from: KEYSTONE,
        demo: <StreamingDemo />,
      },
    ],
  },
  {
    title: "Systems",
    pieces: [
      { name: "Command menu", date: "October 2026", live: `${KEYSTONE_DOCS}/components/command-menu`, line: "Grouped commands in a combobox NVDA can read.", from: KEYSTONE, demo: <CommandDemo /> },
      {
        name: "Components", date: "October 2026", live: `${KEYSTONE_DOCS}/components/segmented-control`,
        line: "A segmented control, buttons and a menu, each with keyboard support.",
        from: KEYSTONE,
        demo: (
          <div className="demo">
            <KeystonePlayground />
          </div>
        ),
      },
    ],
  },
];

export default function Craft() {
  return (
    <div className="page craft">
      <h1>Craft</h1>
      <p className="intro__lede">Interface pieces from my projects, running live.</p>

      {GROUPS.map((group) => (
        <section key={group.title} className="craft__group" aria-labelledby={`craft-${group.title}`}>
          <h2 id={`craft-${group.title}`}>{group.title}</h2>
          {group.pieces.map((piece) => (
            <article key={piece.name} className="craft__piece">
              <h3>{piece.name}</h3>
              <p className="craft__line">{piece.line}</p>
              <p className="craft__meta muted">
                {piece.date} · <Link href={`/work/${piece.from.slug}/`}>From {piece.from.title}</Link> ·{" "}
                <a href={piece.live}>View live</a>
              </p>
              {piece.demo}
            </article>
          ))}
        </section>
      ))}

      {SITE.signoff ? (
        <p className="signoff">
          {SITE.signoff} <span className="muted">{SITE.signoffYear}</span>
        </p>
      ) : null}
    </div>
  );
}
