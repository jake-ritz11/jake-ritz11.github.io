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
        what each option changes. The <a href={QUESTION_SITE}>demos</a> run in both themes and four layouts.
      </p>
      <p>
        Each comparison below puts two versions of the same question side by side. Version A is today&apos;s card, and it
        works as the app does. Version B is a placeholder until the redesign is built.
      </p>

      <h2>An animation choice</h2>
      <p>Today&apos;s desktop card has a preview box beside the options, but it holds words.</p>
      <QuestionCompare
        view="card"
        set="design"
        q={0}
        hint="Hover each option to change the preview."
        question="Which one shows you what each reveal looks like?"
        title="the logo reveal question"
        redesign="The box plays each option's animation."
      />

      <h2>A colour choice</h2>
      <p>To see what a colour looks like, I ask Claude to show me before I answer.</p>
      <QuestionCompare
        view="card"
        set="design"
        q={1}
        hint="Hover each option to change the preview."
        question="Which one lets you pick a colour without asking to see it?"
        title="the accent colour question"
        redesign="The box applies each colour to a button and a link."
      />

      <h2>A number</h2>
      <p>A balance question lists each value as a line of text, so the change from the current value is yours to work out.</p>
      <QuestionCompare
        view="card"
        set="build"
        q={1}
        hint="Hover each option to change the preview."
        question="Which one shows how much each option changes the damage?"
        title="the critical-hit multiplier question"
        redesign="Each option shows its change under it, old against new."
      />

      <h2>A code change</h2>
      <p>When the question is about code, the preview box holds the new code as plain text.</p>
      <QuestionCompare
        view="card"
        set="build"
        q={2}
        hint="Hover each option to change the preview."
        question="Which one shows what each fix changes?"
        title="the save timeout question"
        redesign="The box shows each fix as a diff."
      />

      <h2>On the phone</h2>
      <p>On the iPhone the card docks over the conversation it asks about, and it has no preview.</p>
      <QuestionCompare
        view="phone"
        set="design"
        q={0}
        hint="Tap an option, then Next."
        question="Which one lets you read the conversation while you answer?"
        title="the logo reveal question on the phone"
        redesign="The card sits in the conversation, with a preview."
      />
    </>
  );
}
