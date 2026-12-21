import { Figure } from "@/components/media";
import { TRANSCRIPT_REPO, TRANSCRIPT_SITE } from "@/content/site";

export function FastLongTranscript() {
  return (
    <>
      <Figure wide>
        <img
          src="/media/tr-demo.webp"
          alt="The demo: live measurements across the top, the four fixes as checkboxes with the off-screen method and two sliders on the left, and a reply streaming into the transcript, its newest word still sharpening in, above the message box with its Stop button."
          width={2000}
          height={1125}
          decoding="async"
        />
      </Figure>
      <p>
        The test is a chat with 10,000 messages and a reply streaming in at 60 tokens a second. Built the obvious way, a
        letter I typed while it streamed took about a second and a half to show up. That&apos;s on a desktop i9 with
        Chrome&apos;s CPU slowed down 4×. I fixed it in four steps and made
        each one a switch in the demo, so you can turn them off and watch it fall apart.
      </p>
      <p>
        The chat moves like claude.ai&apos;s. I took the values from its CSS: a sent message rises on a spring, and new
        text sharpens in from a blur over 90 ms.
      </p>

      <h2>The four fixes</h2>
      <p>
        First, only the row that changed renders. Before, every token re-rendered all 10,000. Second, the markdown is
        split into blocks, and only the last block gets parsed again. Third, rows off screen are skipped. Fourth, the view
        follows the reply until you scroll up, then leaves you alone.
      </p>

      <h2>Skipping off-screen rows did the work</h2>
      <p>
        With all four on, INP went from 1,528 ms to 48 ms, and frames over 50 ms went from 31 of 168 to 1 of 1,893.
        Almost all of that came from the third fix.
      </p>
      <p>
        There are two ways to skip rows, and the demo has both. A virtualized list was the fastest, at 24 ms, but it
        keeps about ten rows in the page, so Ctrl+F can&apos;t find anything else. <code>content-visibility</code> keeps
        all 10,000, and find still reaches the very first message. I went with that one and gave up a little speed for it.
      </p>
      <p>
        Memoizing the markdown is the fix the streaming docs lead with. Here it did nothing I could measure. I left the
        switch in anyway, because that&apos;s a result too.
      </p>

      <h2>What didn&apos;t work</h2>
      <p>
        My first try put <code>content-visibility</code> on every row, and it barely helped. In a trace, Chrome was
        checking all 10,000 rows against the viewport every frame, and that cost more than the rendering it saved.
        Grouping the rows 50 at a time fixed it.
      </p>
      <p>
        I also had the list in a flex column, so one row growing relaid out every row. The virtual list showed nothing on
        first load, because React attaches a parent&apos;s ref after the child&apos;s effects run. And my first pin never
        let go if you scrolled up from the very end.
      </p>

      <p className="case__links">
        <a href={TRANSCRIPT_SITE}>Live demo</a> · <a href={TRANSCRIPT_REPO}>Source</a> ·{" "}
        <a href={`${TRANSCRIPT_REPO}/blob/main/DESIGN.md`}>Design doc</a>
      </p>
    </>
  );
}
