import { QuestionCompare } from "@/components/demos/QuestionCompare";
import { QUESTION_SITE } from "@/content/site";

export function QuestionCard() {
  return (
    <>
      <p>
        When Claude Code asks a multiple-choice question, each option is a line of text. A choice between animations,
        colours or a balance number still has to be described in words, and on the phone the card covers the conversation
        it is asking about.
      </p>
      <p>
        I rebuilt today&apos;s desktop and iPhone cards from screenshots, then redesigned the card so its preview box shows
        what each option changes: the animation for a visual choice, old against new for a number, a diff only when the
        question is about code. The <a href={QUESTION_SITE}>demos</a> run in both themes and four layouts.
      </p>
      <p>
        Each section puts today&apos;s card beside the redesign of the same question. Today is the rebuild, and it works as
        the app does. The redesign side is a placeholder until it is built.
      </p>

      <h2>The preview box holds text</h2>
      <p>
        Today&apos;s desktop card has a preview box beside the options, but it holds words. For a question about an
        animation, the box describes the motion.
      </p>
      <QuestionCompare
        device="desktop"
        set="design"
        q={0}
        title="the logo reveal question"
        redesign="The box plays each option's animation."
      />

      <h2>Every option reads the same</h2>
      <p>
        A balance question lists each number as a line of text in the same style as the rest, so the change from the
        current value is something you work out.
      </p>
      <QuestionCompare
        device="desktop"
        set="build"
        q={1}
        title="the critical-hit multiplier question"
        redesign="Each option shows its change under it, old against new."
      />

      <h2>Seeing the difference means asking</h2>
      <p>To see what a colour choice looks like, I ask Claude to show me, then answer.</p>
      <QuestionCompare
        device="desktop"
        set="design"
        q={1}
        title="the accent colour question"
        redesign="The box applies each colour to a button and a link."
      />

      <h2>On the phone the card covers the chat</h2>
      <p>On the iPhone the card docks over the conversation it asks about, and it has no preview.</p>
      <QuestionCompare
        device="phone"
        set="design"
        q={0}
        title="the logo reveal question on the phone"
        redesign="The card sits in the conversation, with a preview."
      />
    </>
  );
}
