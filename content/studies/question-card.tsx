import { QuestionCompare } from "@/components/demos/QuestionCompare";
import { QUESTION_SITE } from "@/content/site";

export function QuestionCard() {
  return (
    <>
      <p>I hate not seeing mocks in Claude&apos;s questions.</p>
      <p>
        When Claude Code asks me a multiple-choice question, every option is a line of text. A layout, a color, an
        animation, a chart: it all gets described in words, or it&apos;s a rough skeleton that doesn&apos;t fully
        represent the thing I&apos;m trying to build. Previews can&apos;t show it. And all of the text looks the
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
        Below, I put today&apos;s card next to my version of it. Play around with them and see which one you prefer.
      </p>

      <h2>I want to see the mock</h2>
      <p>
        Here Claude is asking how a project grid should lay out. Today&apos;s preview box can draw a layout with dashes
        and pipes, and for boxes on a page that mostly works. What it can&apos;t do is show me my current layout next to
        each option, so I&apos;m comparing from memory.
      </p>
      <QuestionCompare
        view="card"
        set="design"
        q={2}
        hint="Hover each option to change the preview."
        title="the project grid question"
        redesign="the box draws each layout as a wireframe, next to today's."
      />

      <h2>Show me the color</h2>
      <p>
        For a gradient, today&apos;s box gives me the CSS, like <code>linear-gradient(135deg, #faf9f5, #e3e9fd)</code>.
        I can&apos;t picture that. I want to see it behind the hero.
      </p>
      <QuestionCompare
        view="card"
        set="color"
        q={3}
        hint="Hover each option to change the preview."
        title="the hero gradient question"
        redesign="the box puts each gradient behind the hero, next to today's."
      />

      <h2>Show me the animation</h2>
      <p>
        Today an animation becomes frames written out as text: a timestamp and what the name looks like at that moment.
        I can&apos;t watch a list of frames, so I either picture it in my head (which is nearly impossible to visualize)
        or ask Claude to build it so I can see it play.
      </p>
      <QuestionCompare
        view="card"
        set="design"
        q={0}
        hint="Hover each option to change the preview."
        title="the logo reveal question"
        redesign="the box plays each option's animation."
      />

      <h2>Show me the chart</h2>
      <p>
        When the choice is a chart type, today&apos;s box draws the chart with text characters. The bars hold up. The
        line is a row of asterisks, and the area turns into a staircase. I want to see the real chart. Maybe it could
        even bring in the components or style the project I&apos;m currently working on uses.
      </p>
      <QuestionCompare
        view="card"
        set="charts"
        q={1}
        hint="Hover each option to change the preview."
        title="the signups chart question"
        redesign="the box draws the same twelve months as each chart."
      />

      <h2>The diff falls apart</h2>
      <p>
        A code question shows the change as <code>-</code> and <code>+</code> lines, but the box treats it as plain
        text. The <code>-</code> line turns into a bullet point and loses its code font, so the old code and the new
        code don&apos;t read as one diff.
      </p>
      <QuestionCompare
        view="card"
        set="build"
        q={2}
        hint="Hover each option to change the preview."
        title="the save timeout question"
        redesign="the box shows each fix as a diff."
      />

      <h2>Some visual context</h2>
      <p>
        When Claude asks whether to post a reply for me, today&apos;s box holds the reply as plain text. I want to see
        it the way it&apos;ll look once it&apos;s posted. I&apos;m stretching it here, but it&apos;s just an idea I had.
      </p>
      <QuestionCompare
        view="card"
        set="ship"
        q={3}
        hint="Hover each option to change the preview."
        title="the review reply question"
        redesign="the box shows the reply as it will look on the pull request."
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
        title="the logo reveal question on the phone"
        redesign="the phone card gets the same preview, above the options."
      />

      <h2>Is it worth it?</h2>
      <p>
        Not everything should have a preview like this. There would definitely need to be some complex systems in place
        to generate previews like these. And then there&apos;s the question of token usage, and whether all of this is
        worth the extra usage to generate the mocks and previews.
      </p>
      <p>
        But for someone who&apos;s visually oriented and needs to see changes before committing to a direction,
        it&apos;s worth it to me.
      </p>
    </>
  );
}
