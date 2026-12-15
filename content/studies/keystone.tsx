import { StreamingDemo } from "@/components/demos/StreamingDemo";
import { Figure, ThemedImage } from "@/components/media";
import { KEYSTONE_DOCS, KEYSTONE_REPO } from "@/content/site";

export function Keystone() {
  return (
    <>
      <h2>Built for agents to read</h2>
      <p>
        Agents guess. They make up props, hard-code colors and drop the focus ring. An MCP server gives Claude the tokens and
        the component reference, then audits what it writes.
      </p>

      <h2>Tokens</h2>
      <p>
        A palette tier and a semantic tier, in light, dark and two high-contrast themes. This site runs on them. Switch the
        theme from the header.
      </p>
      <Figure>
        <ThemedImage
          light="/media/keystone-cmd-light.webp"
          dark="/media/keystone-cmd-dark.webp"
          alt="Keystone's command menu: a search field, then commands grouped under Tasks, View and Help, with keyboard shortcuts on the right."
          width={561}
          height={400}
        />
      </Figure>

      <h2>On the platform</h2>
      <p>
        Dialog on <code>showModal()</code>. Menu, Tooltip and Popover on the <code>popover</code> attribute and CSS anchor
        positioning. React is the only runtime dependency.
      </p>

      <h2>A screen reader in CI</h2>
      <p>
        NVDA runs on every push and checks the words it speaks. It caught a command menu that never announced its search
        field, and tabs read twice because of <code>aria-controls</code>.
      </p>

      <h2>Streaming replies</h2>
      <p>
        Whole sentences go to a hidden live region instead of every change. NVDA spoke 6 utterances instead of 25.{" "}
        <a href={`${KEYSTONE_DOCS}/writing/streaming`}>How it was measured</a>.
      </p>
      <StreamingDemo />

      <h2>Tested</h2>
      <ul>
        <li>24 components, each with a keyboard model, focus return and a reduced-motion fallback.</li>
        <li>425 Playwright tests in Chromium and WebKit, plus Firefox in CI.</li>
        <li>36 NVDA checks, and axe on every docs page in four themes.</li>
      </ul>

      <h2>Not proven yet</h2>
      <p>
        Whether the MCP server changes what Claude builds. The eval harness is built and tested against a scripted model (
        <a href={`${KEYSTONE_DOCS}/writing/evals`}>the method</a>). VoiceOver and JAWS are still manual.
      </p>
      <p>
        <a href={KEYSTONE_DOCS}>Docs site</a> · <a href={KEYSTONE_REPO}>Source</a> ·{" "}
        <a href={`${KEYSTONE_DOCS}/writing/decisions`}>Every decision, with what broke</a>
      </p>
    </>
  );
}
