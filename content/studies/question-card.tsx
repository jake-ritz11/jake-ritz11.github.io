import { QuestionCompare } from "@/components/demos/QuestionCompare";
import { QUESTION_SITE } from "@/content/site";

export function QuestionCard() {
  return (
    <>
      <p>I hate not seeing mocks in Claude&apos;s questions.</p>
      <p>
        When Claude Code asks me a multiple-choice question, every option is a line of text. A layout, a colour, an
        animation, a chart: it all gets described in words. Previews can&apos;t show it. And all of the text looks the
        same. There&apos;s no code styling, no other styling, nothing to help show what Claude is trying to get across.
      </p>
      <p>
        So I&apos;m always asking Claude to show me the difference each choice makes, whether that&apos;s a code change,
        a word change or a mock. Lately my workflow goes something like this: I ask Claude to make an artifact where I can
        preview the different mocks, I look through them, and then it asks me which one I prefer. That&apos;s a whole
        extra step for something the question should do on its own.
      </p>
      <p>
        The phone is worse. Sometimes Claude writes a bunch of stuff, or a mock, related to the question, and then the
        choices pop up over the whole screen. I end up closing the question to read, reopening it to answer, and going
        back and forth.
      </p>
      <p>
        So I rebuilt today&apos;s desktop and iPhone cards from screenshots, then redesigned the card so the preview shows
        what each option changes: the mock itself, the chart, the diff, the words that change. The{" "}
        <a href={QUESTION_SITE}>demos</a> have 52 sample questions in 13 sets, in both themes and four layouts.
      </p>
      <p>
        In each comparison below, one version is today&apos;s card, working the way the app does, and the other is the
        redesign. Pick the one that answers the question, and it&apos;ll tell you which is which.
      </p>

      <h2>I want to see the mock</h2>
      <p>
        Here Claude is asking how a project grid should lay out. Today&apos;s preview box says <code>grid: 3</code>. I
        don&apos;t want to read that. I want to see the grid.
      </p>
      <QuestionCompare
        view="card"
        set="design"
        q={2}
        hint="Hover each option to change the preview."
        question="Which one shows you the layout you're picking?"
        title="the project grid question"
        redesign="the box draws each layout as a wireframe, next to today's."
      />

      <h2>An animation, in words</h2>
      <p>An animation gets a sentence. I have to picture it myself, or ask Claude to build it so I can watch.</p>
      <QuestionCompare
        view="card"
        set="design"
        q={0}
        hint="Hover each option to change the preview."
        question="Which one shows you what each reveal looks like?"
        title="the logo reveal question"
        redesign="the box plays each option's animation."
      />

      <h2>A graph, as a formula</h2>
      <p>
        When the choice is a curve, today&apos;s box holds the formula. I want both curves on one chart, so I can see
        what changes.
      </p>
      <QuestionCompare
        view="card"
        set="charts"
        q={0}
        hint="Hover each option to change the preview."
        question="Which one shows how each curve changes the game?"
        title="the XP curve question"
        redesign="the box draws today's curve dashed and this option's curve solid."
      />

      <h2>All of the text looks the same</h2>
      <p>
        A code question puts the new code in the box as plain text, styled like everything else. There&apos;s no diff, so
        I can&apos;t tell what was there before.
      </p>
      <QuestionCompare
        view="card"
        set="build"
        q={2}
        hint="Hover each option to change the preview."
        question="Which one shows what each fix changes?"
        title="the save timeout question"
        redesign="the box shows each fix as a diff."
      />

      <h2>A word change</h2>
      <p>For wording, I want to see the message where it shows up, and which words changed.</p>
      <QuestionCompare
        view="card"
        set="design"
        q={3}
        hint="Hover each option to change the preview."
        question="Which one shows what each message changes?"
        title="the error message question"
        redesign="the box shows the message in place, with the changed words marked."
      />

      <h2>On the phone</h2>
      <p>
        On the iPhone the card covers the conversation it&apos;s asking about, and it has no preview. If Claude wrote
        something I need to read first, I close the card, scroll, and open it again.
      </p>
      <QuestionCompare
        view="phone"
        set="design"
        q={0}
        hint="Tap an option, then Next."
        question="Which one shows you what you're picking?"
        title="the logo reveal question on the phone"
        redesign="the phone card gets the same preview, above the options."
      />
    </>
  );
}
