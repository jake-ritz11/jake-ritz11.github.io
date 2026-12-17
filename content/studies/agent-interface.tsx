import { ApprovalDemo, VisibilityDemo } from "@/components/demos/AgentDemos";
import { MotionDemo } from "@/components/demos/MotionDemo";
import { Figure, ThemedImage } from "@/components/media";
import { KEYSTONE_AGENT, KEYSTONE_DOCS } from "@/content/site";

export function AgentInterface() {
  return (
    <>
      <Figure wide>
        <ThemedImage
          light="/media/agent-light.webp"
          dark="/media/agent-dark.webp"
          alt="The agent app. Left: a plan with one of two steps done, collapsed tool rows, an explanation of a typo in a link, and a diff of index.html with Reject and Approve. Right: a preview of the website, with Now and Before, Light and Dark, Desktop and Phone controls."
          width={1280}
          height={800}
        />
      </Figure>
      <p>
        I built an app for working with a coding agent in 2026, to study three open questions. Should it plan before it
        starts? How much of its work should you see? When should you approve its edits? Each answer is a setting, and I wrote
        down what I expect from each before anyone used it. Everything in it comes from Keystone.
      </p>
      <p>It&apos;s deployed. The study is designed and the logging is built, but it hasn&apos;t been run.</p>

      <h2>How much you see</h2>
      <p>The same run, shown three ways: every step, a written account, or only what changed.</p>
      <VisibilityDemo />

      <h2>Approving edits</h2>
      <p>
        The agent loop runs in the browser, so approving an edit means the browser holds the next request until you decide.
        The API key stays on the server.
      </p>
      <ApprovalDemo />

      <h2>Motion</h2>
      <p>Steps arrive with a short animation. With reduced motion they appear at once, and a badge marks the newest.</p>
      <MotionDemo />

      <p className="case__links">
        <a href={KEYSTONE_AGENT}>Try the app</a> · <a href={`${KEYSTONE_DOCS}/writing/study-plan`}>Study plan</a> ·{" "}
        <a href={`${KEYSTONE_DOCS}/writing/variants`}>What I expect</a>
      </p>
    </>
  );
}
