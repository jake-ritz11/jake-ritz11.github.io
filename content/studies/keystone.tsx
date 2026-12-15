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
            A React design system of 24 components, built on the browser&apos;s own <code>&lt;dialog&gt;</code>,{" "}
            <code>popover</code> and anchor positioning, with React as the only runtime dependency.
          </li>
          <li>An MCP server that gives Claude the tokens and the component reference, and audits what it writes.</li>
          <li>
            425 Playwright tests in Chromium and WebKit, and NVDA running in CI, which found a bug the other tests could not.
          </li>
        </ul>
      </section>

      <h2>The problem</h2>
      <p>
        I wanted a component kit that an AI agent could build with correctly, not just a kit people could. Agents guess. They
        invent props, hard-code colors, and drop the focus ring. So the system had to be readable by a model, and it had to be
        able to check a model&apos;s work.
      </p>
      <p>
        That set three goals: every value comes from a token, every component carries its keyboard model and reduced-motion
        fallback with it, and the rules can be run as code instead of read as a style guide.
      </p>

      <h2>What I built</h2>
      <p>
        The tokens come in two tiers. A palette holds every raw color, and a semantic tier says what each color is for
        (<code>accent</code>, <code>textMuted</code>) in light, dark and two high-contrast themes. Components read only the
        semantic tier, through CSS variables. This page is built from the same packages: switch the theme or turn on high
        contrast from the header and every color here follows.
      </p>
      <p>
        The MCP server has four tools: <code>get_tokens</code>, <code>get_component</code>, <code>audit_component</code> and{" "}
        <code>generate_component</code>. The audit fails a file for a hard-coded color, off-scale spacing, a pointer target
        with no <code>:focus-visible</code> style, motion with no reduced-motion fallback, or a clickable <code>div</code>.
        The component reference reads the same data the docs pages render, and the props tables are generated from each
        component&apos;s JSDoc, so the editor, the docs and the agent read the same sentence for each prop.
      </p>
      <Figure caption="The command menu, one of the overlays built on the platform. It follows the ARIA combobox pattern after NVDA showed the first version hid the search field.">
        <ThemedImage
          light="/media/keystone-cmd-light.webp"
          dark="/media/keystone-cmd-dark.webp"
          alt="Keystone's command menu: a search field, then commands grouped under Tasks, View and Help, with keyboard shortcuts on the right."
          width={561}
          height={400}
        />
      </Figure>

      <h2>Decisions</h2>
      <h3>The platform instead of a headless library</h3>
      <p>
        Dialog uses <code>showModal()</code>. Menu, Tooltip and Popover use the <code>popover</code> attribute and CSS anchor
        positioning. That removed a dependency and a layer of focus management I would otherwise have to trust, at a cost: the
        browser floor is Chrome and Edge 120, Firefox 129 and Safari 17.5, and jsdom implements none of it. So every
        behavior test runs in real browser engines.
      </p>
      <h3>A screen reader in CI</h3>
      <p>
        Role and name checks do not say what a screen-reader user hears. NVDA now runs in CI on Windows on every push, and
        the tests check the words it speaks. Most of what the first runs found were mistakes in my tests. Then they found a
        real bug: when the command menu opened, NVDA read the first command and never mentioned the search field, so nobody
        using it was told they could type.
      </p>
      <p>
        NVDA also read each newly selected tab twice. I could not find the cause in the markup, so I built a page that added
        the tab pattern&apos;s attributes one at a time and had CI record what NVDA said after each. The repeat appeared only
        once <code>aria-controls</code> was added, so Tabs no longer sets it.
      </p>
      <h3>What a streaming reply should say</h3>
      <p>
        A reply from an agent arrives a few characters at a time. Making the text a live region hands the screen reader every
        change; keeping it silent makes people wait for the end. <code>StreamingText</code> sits between the two: a hidden
        region receives whole sentences, and an unfinished one is said only once the stream pauses. Try both below.
      </p>
      <StreamingDemo />
      <p>
        In CI, NVDA spoke the example&apos;s 6 sentences as 6 utterances. With the text itself as the live region it began 25
        utterances, each starting again from the first word. The sources and the limits are in{" "}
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
          For the more complicated tests, I broke the code each one guards and confirmed it failed, so no test passes without
          checking anything.
        </li>
      </ul>

      <h2>What isn&apos;t proven</h2>
      <p>
        The claim the MCP server exists for, that it changes what Claude builds, is still an expectation. The eval harness
        gives Claude 8 UI tasks with and without the tools and scores the files; it is tested against a scripted model, and I
        wrote my expectations down before the first real run (<a href={`${KEYSTONE_DOCS}/writing/evals`}>the method</a>).
        Only NVDA with Chrome is automated; VoiceOver and JAWS are manual checks I have not done yet.
      </p>
      <h2>What I would do differently</h2>
      <p>
        Put the screen reader in CI with the first component instead of the fifteenth. The command menu bug would have been
        caught the day it was written.
      </p>
      <p>
        <a href={KEYSTONE_DOCS}>Docs site</a> · <a href={KEYSTONE_REPO}>Source</a> ·{" "}
        <a href={`${KEYSTONE_DOCS}/writing/decisions`}>Every decision, with what broke</a>
      </p>
    </>
  );
}
