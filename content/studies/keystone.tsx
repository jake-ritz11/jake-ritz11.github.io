import { StreamingDemo } from "@/components/demos/StreamingDemo";
import { Figure, ThemedImage } from "@/components/media";
import { KEYSTONE_DOCS, KEYSTONE_REPO } from "@/content/site";

export function Keystone() {
  return (
    <>
      <p>
        I built Keystone in 2026, a React design system of 24 components on the browser&apos;s own dialog, popover and anchor
        positioning, which saves a dependency and a layer of focus management.
      </p>
      <p>
        I wanted Claude to build with it as well as people do, so an MCP server gives it the tokens and the component docs,
        then audits what it writes for hard-coded colors and missing focus styles.
      </p>
      <p>
        NVDA runs on every push and checks what it says out loud. It caught a command menu that never mentioned its search
        field, which none of the other tests found. Replies that stream in reach the screen reader in whole sentences, which
        you can try below.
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
      <StreamingDemo />
      <p>
        <a href={KEYSTONE_DOCS}>Docs site</a> · <a href={KEYSTONE_REPO}>Source</a> ·{" "}
        <a href={`${KEYSTONE_DOCS}/writing/decisions`}>Decisions</a>
      </p>
    </>
  );
}
