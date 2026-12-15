import { ApprovalDemo, VisibilityDemo } from "@/components/demos/AgentDemos";
import { Figure, ThemedImage } from "@/components/media";
import { KEYSTONE_AGENT, KEYSTONE_DOCS } from "@/content/site";

export function AgentInterface() {
  return (
    <>
      <h2>Three open questions</h2>
      <p>
        Plan first, or start at once. How much of the agent&apos;s work to show. When to approve its edits. Each answer is a
        setting, and I wrote my expectations down before anyone used it.
      </p>
      <Figure wide>
        <ThemedImage
          light="/media/agent-light.webp"
          dark="/media/agent-dark.webp"
          alt="The agent app. Left: a plan with one of two steps done, collapsed tool rows, an explanation of a typo in a link, and a diff of index.html with Reject and Approve. Right: a preview of the website, with Now and Before, Light and Dark, Desktop and Phone controls."
          width={1280}
          height={800}
        />
      </Figure>

      <h2>Visibility</h2>
      <p>The same run at three levels of detail.</p>
      <VisibilityDemo />

      <h2>Approval</h2>
      <p>The agent loop runs in the browser, so the next request waits until you decide.</p>
      <ApprovalDemo />

      <h2>Under the hood</h2>
      <p>
        Agent logic in a pure reducer with no React, tested in Node. Tools run against an in-memory site, previewed in a
        sandboxed iframe. The API key stays on the server, with rate and token caps.
      </p>

      <h2>Motion</h2>
      <p>
        Animation only says something arrived, is running or finished. Two-second loops. Words and color in place of movement
        under reduced motion.
      </p>
      <Figure>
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

      <h2>Status</h2>
      <p>
        Deployed, with live mode and replays that need no key. 31 Playwright tests. The study&apos;s consent and logging are
        built, and nobody has used it in the study yet (<a href={`${KEYSTONE_DOCS}/writing/variants`}>my expectations</a>).
      </p>
      <p>
        <a href={KEYSTONE_AGENT}>Try the app</a> · <a href={`${KEYSTONE_DOCS}/writing/study-plan`}>Study plan</a> ·{" "}
        <a href={`${KEYSTONE_DOCS}/writing/case-study`}>The long version</a>
      </p>
    </>
  );
}
