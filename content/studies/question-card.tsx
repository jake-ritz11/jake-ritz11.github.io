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
      <p>The write-up is in progress.</p>
    </>
  );
}
