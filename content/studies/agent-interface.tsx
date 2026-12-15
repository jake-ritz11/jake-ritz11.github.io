import { ApprovalDemo, VisibilityDemo } from "@/components/demos/AgentDemos";
import { Figure, ThemedImage } from "@/components/media";
import { KEYSTONE_AGENT, KEYSTONE_DOCS } from "@/content/site";

export function AgentInterface() {
  return (
    <>
      <section className="in-short" aria-labelledby="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          <li>
            Three open questions about agent interfaces (planning, visibility, approval), built as settings, so people can do
            the same task under different answers.
          </li>
          <li>
            Every part comes from Keystone. When the app needed something the kit didn&apos;t have, the kit got it first, with
            docs and tests.
          </li>
          <li>
            Recorded replays and live Claude sessions run through the same state logic, so you can see it work without an API
            key.
          </li>
        </ul>
      </section>

      <h2>The question</h2>
      <p>
        Coding agents can read a codebase, make a plan and edit files. The interfaces around them are newer than the agents,
        and three questions about them are still open. Should the agent start right away, or show a plan and wait? How much of
        its work should you see, down to every file it reads? And should you decide on each edit as it comes in, review them
        all at the end, or let them apply and undo the ones you don&apos;t want?
      </p>
      <p>
        I didn&apos;t want to just argue for one answer to each. So I built an app where each answer is a setting, and I wrote
        down what I expect from each one before anyone used it. That way I can&apos;t quietly adjust my expectations to fit the
        results.
      </p>
      <Figure
        wide
        caption="A session waiting for approval: the plan, the agent's reasoning, the proposed diff, and a live preview of the site it's editing."
      >
        <ThemedImage
          light="/media/agent-light.webp"
          dark="/media/agent-dark.webp"
          alt="The agent app. Left: a plan with one of two steps done, collapsed tool rows, an explanation of a typo in a link, and a diff of index.html with Reject and Approve. Right: a preview of the website, with Now and Before, Light and Dark, Desktop and Phone controls."
          width={1280}
          height={800}
        />
      </Figure>

      <h2>Visibility, three ways</h2>
      <p>
        Here&apos;s the same short run under each visibility setting. Timeline shows every tool call. Narrative folds back-to-back
        reads and searches into one line and keeps edits whole. Outcomes only shows what the agent says and changes, which
        means you lose the chance to catch it reading the wrong file.
      </p>
      <VisibilityDemo />

      <h2>How it&apos;s built</h2>
      <p>
        The agent&apos;s logic has no React in it. <code>agent-core</code> turns events (a streamed piece of text, a tool
        call, an approval) into session state through a pure reducer, and its tests run in Node. The tools run in the browser
        against an in-memory copy of a small website, so nothing the model writes can touch a real file system. The preview
        shows that site in a sandboxed iframe with scripts off.
      </p>
      <p>
        Approval ended up simpler than I expected, because the agent loop runs in the browser. When the model ends a turn with
        edits, the browser doesn&apos;t send the next request until you decide. The three approval settings all use that same
        loop. The only difference is when it waits.
      </p>
      <ApprovalDemo />
      <p>
        The API key never reaches the browser. The server builds the prompt and the tool definitions itself, limits the request
        rate, and caps tokens per session and per day. The browser only sends the conversation.
      </p>

      <h2>Motion that carries information</h2>
      <p>
        An agent can work for tens of seconds before anything new shows up. A static screen makes that look broken, and a busy
        one is tiring to sit next to. So before animating anything I wrote four rules. Every animation says something arrived,
        is still running, or finished. Loops take two seconds a cycle. Nothing moves under the pointer. And with reduced motion
        on, the movement stops but the information stays, as words, color or a still mark.
      </p>
      <Figure caption="The same session at phone width. I check every page at 320 and 375 px for sideways scrolling and tap-target size.">
        <div className="phone">
          <ThemedImage
            light="/media/agent-phone-light.webp"
            dark="/media/agent-phone-dark.webp"
            alt="The agent app on a phone: the plan, the diff with Approve and Reject, and the note field, stacked in one column."
            width={390}
            height={844}
          />
        </div>
      </Figure>

      <h2>Results so far</h2>
      <ul>
        <li>It&apos;s deployed with live mode on, and replays run without a key.</li>
        <li>
          31 Playwright tests for the app, plus visual tests of the task picker and a waiting session at desktop and phone
          widths, in both themes.
        </li>
        <li>The study&apos;s consent, logging and data dictionary are built.</li>
      </ul>

      <h2>What isn&apos;t proven</h2>
      <p>
        Nobody has used it in the study yet, so every expectation in{" "}
        <a href={`${KEYSTONE_DOCS}/writing/variants`}>Interaction variants</a> is untested. Live mode has run against the real
        API in one smoke test after deploying. I&apos;ll publish the results here whatever they show, including the
        expectations I got wrong.
      </p>
      <p>
        <a href={KEYSTONE_AGENT}>Try the app</a> · <a href={`${KEYSTONE_DOCS}/writing/study-plan`}>Study plan</a> ·{" "}
        <a href={`${KEYSTONE_DOCS}/writing/case-study`}>The long version</a>
      </p>
    </>
  );
}
