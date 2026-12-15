import { StreamingDemo } from "@/components/demos/StreamingDemo";
import { Figure, ThemedImage } from "@/components/media";
import { KEYSTONE_DOCS, KEYSTONE_REPO } from "@/content/site";

export function Keystone() {
  return (
    <>
      <section className="in-short" aria-labelledby="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          <li>
            A React design system with 24 components. It&apos;s built on what the browser already gives you (
            <code>&lt;dialog&gt;</code>, <code>popover</code> and anchor positioning), and React is the only runtime dependency.
          </li>
          <li>An MCP server that hands Claude the tokens and the component reference, then audits what it writes.</li>
          <li>
            425 Playwright tests in Chromium and WebKit, plus NVDA running in CI. NVDA found a bug none of the other tests
            could.
          </li>
        </ul>
      </section>

      <h2>The problem</h2>
      <p>
        I wanted a component kit an AI agent could build with correctly, not only one people could. Agents guess. They make up
        props, hard-code colors and drop the focus ring. So the system had to be something a model could read, and it had to
        be able to check the model&apos;s work.
      </p>
      <p>
        That gave me three goals. Every value comes from a token. Every component brings its keyboard model and reduced-motion
        fallback with it. And the rules run as code, instead of sitting in a style guide.
      </p>

      <h2>What I built</h2>
      <p>
        The tokens come in two tiers. The palette holds every raw color, and the semantic tier says what each one is for (
        <code>accent</code>, <code>textMuted</code>) across light, dark and two high-contrast themes. Components only ever read
        the semantic tier, through CSS variables. This site is built from the same packages, so if you switch the theme or turn
        on high contrast from the header, every color here follows.
      </p>
      <p>
        The MCP server has four tools: <code>get_tokens</code>, <code>get_component</code>, <code>audit_component</code> and{" "}
        <code>generate_component</code>. The audit fails a file for a hard-coded color, off-scale spacing, a pointer target
        with no <code>:focus-visible</code> style, motion with no reduced-motion fallback, or a clickable <code>div</code>.
        The component reference reads the same data the docs pages render, and the props tables come from each
        component&apos;s JSDoc. So the editor, the docs and the agent all read the same sentence for each prop.
      </p>
      <Figure caption="The command menu, one of the overlays built on the platform. It follows the ARIA combobox pattern because NVDA showed me the first version hid the search field.">
        <ThemedImage
          light="/media/keystone-cmd-light.webp"
          dark="/media/keystone-cmd-dark.webp"
          alt="Keystone's command menu: a search field, then commands grouped under Tasks, View and Help, with keyboard shortcuts on the right."
          width={561}
          height={400}
        />
      </Figure>

      <h2>Decisions</h2>
      <h3>The platform over a headless library</h3>
      <p>
        Dialog uses <code>showModal()</code>. Menu, Tooltip and Popover use the <code>popover</code> attribute and CSS anchor
        positioning. That cut a dependency, and a layer of focus management I&apos;d otherwise have to trust. The tradeoff is
        the browser floor (Chrome and Edge 120, Firefox 129, Safari 17.5), and jsdom doesn&apos;t implement any of it, so every
        behavior test runs in real browser engines.
      </p>
      <h3>A screen reader in CI</h3>
      <p>
        Role and name checks don&apos;t tell you what a screen-reader user hears. So NVDA runs in CI on Windows on every push,
        and the tests check the words it speaks. To be fair, most of what the first runs caught were mistakes in my own tests.
        Then they caught a real one. When the command menu opened, NVDA read the first command and never mentioned the search
        field, so nobody using it was told they could type.
      </p>
      <p>
        NVDA also read each newly selected tab twice. I couldn&apos;t find the cause in the markup, so I built a page that added
        the tab pattern&apos;s attributes one at a time and had CI record what NVDA said after each. The repeat only showed up
        once <code>aria-controls</code> was added, so Tabs doesn&apos;t set it.
      </p>
      <h3>What a streaming reply should say</h3>
      <p>
        A reply from an agent shows up a few characters at a time. Make the text a live region and the screen reader gets every
        change. Keep it silent and people wait for the end. <code>StreamingText</code> sits in between: a hidden region gets
        whole sentences, and an unfinished one is only read once the stream pauses. Try both below.
      </p>
      <StreamingDemo />
      <p>
        In CI, NVDA spoke the example&apos;s 6 sentences as 6 utterances. With the text itself as the live region, it started 25
        utterances, each one going back to the first word. The sources and the limits are in{" "}
        <a href={`${KEYSTONE_DOCS}/writing/streaming`}>Streaming and screen readers</a>.
      </p>

      <h2>Results</h2>
      <ul>
        <li>24 components, each with a keyboard model, focus return, a reduced-motion fallback, and both themes.</li>
        <li>
          425 Playwright tests in Chromium and WebKit, Firefox in CI, 36 NVDA checks, axe on every docs page in four themes,
          and screenshot comparisons of every example in light and dark.
        </li>
        <li>
          For the trickier tests, I broke the code each one guards and made sure it failed. No test gets to pass without
          checking something.
        </li>
      </ul>

      <h2>What isn&apos;t proven</h2>
      <p>
        The MCP server exists to change what Claude builds, and that&apos;s still an expectation. The eval harness gives Claude 8
        UI tasks with and without the tools and scores the files. It&apos;s tested against a scripted model, and I wrote my
        expectations down before the first real run (<a href={`${KEYSTONE_DOCS}/writing/evals`}>the method</a>). Only NVDA with
        Chrome is automated. VoiceOver and JAWS are manual checks I haven&apos;t done yet.
      </p>
      <h2>What I&apos;d do differently</h2>
      <p>
        Put the screen reader in CI with the first component, not the fifteenth. The command menu bug would have been caught the
        day I wrote it.
      </p>
      <p>
        <a href={KEYSTONE_DOCS}>Docs site</a> · <a href={KEYSTONE_REPO}>Source</a> ·{" "}
        <a href={`${KEYSTONE_DOCS}/writing/decisions`}>Every decision, with what broke</a>
      </p>
    </>
  );
}
