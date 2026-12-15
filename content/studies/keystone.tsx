import { KeystoneSample } from "@/components/CardMedia";
import { Figure } from "@/components/media";
import { CommandDemo } from "@/components/demos/CommandDemo";
import { StreamingDemo } from "@/components/demos/StreamingDemo";
import { KEYSTONE_DOCS, KEYSTONE_REPO } from "@/content/site";

export function Keystone() {
  return (
    <>
      <Figure wide>
        <KeystoneSample />
      </Figure>
      <p>I built Keystone in 2026, a React design system of 24 components.</p>

      <h2>Built on the platform</h2>
      <p>
        The components sit on the browser&apos;s own dialog, popover and anchor positioning, which saves a dependency and a
        layer of focus management. The command menu is one of them.
      </p>
      <CommandDemo />

      <h2>Screen reader tests</h2>
      <p>
        NVDA runs on every push and checks what it says out loud. It caught a command menu that never mentioned its search
        field, which none of the other tests found. Replies that stream in reach the screen reader in whole sentences.
      </p>
      <StreamingDemo />

      <h2>MCP server</h2>
      <p>
        I wanted Claude to build with it as well as people do, so an MCP server gives it the tokens and the component docs,
        then audits what it writes for hard-coded colors and missing focus styles.
      </p>

      <p className="case__links">
        <a href={KEYSTONE_DOCS}>Docs site</a> · <a href={KEYSTONE_REPO}>Source</a> ·{" "}
        <a href={`${KEYSTONE_DOCS}/writing/decisions`}>Decisions</a>
      </p>
    </>
  );
}
