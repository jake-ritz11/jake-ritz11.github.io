import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ApprovalDemo, VisibilityDemo } from "@/components/demos/AgentDemos";
import { CommandDemo } from "@/components/demos/CommandDemo";
import { MotionDemo } from "@/components/demos/MotionDemo";
import { StreamingDemo } from "@/components/demos/StreamingDemo";
import { KeystonePlayground } from "@/components/KeystonePlayground";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Craft",
  description: "Interface pieces from my projects, running live.",
};

interface Piece {
  name: string;
  line: string;
  from: { title: string; slug: string };
  demo: ReactNode;
}

const KEYSTONE = { title: "Keystone", slug: "keystone" };
const AGENT = { title: "Agent interface", slug: "agent-interface" };

const GROUPS: { title: string; pieces: Piece[] }[] = [
  {
    title: "Agents",
    pieces: [
      { name: "Approval", line: "A diff the agent waits on until you decide.", from: AGENT, demo: <ApprovalDemo /> },
      { name: "Visibility", line: "One agent run at three levels of detail.", from: AGENT, demo: <VisibilityDemo /> },
      { name: "Motion", line: "Status that moves only to say something arrived, runs or finished.", from: AGENT, demo: <MotionDemo /> },
    ],
  },
  {
    title: "Accessibility",
    pieces: [
      {
        name: "Streaming reply",
        line: "Streamed text read to a screen reader in whole sentences.",
        from: KEYSTONE,
        demo: <StreamingDemo />,
      },
    ],
  },
  {
    title: "Systems",
    pieces: [
      { name: "Command menu", line: "Grouped commands in a combobox NVDA can read.", from: KEYSTONE, demo: <CommandDemo /> },
      {
        name: "Components",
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
              <p className="craft__line">
                {piece.line}{" "}
                <Link href={`/work/${piece.from.slug}/`} className="muted">
                  From {piece.from.title}
                </Link>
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
