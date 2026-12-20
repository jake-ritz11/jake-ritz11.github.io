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
        A chat with 10,000 messages gets slow while a reply streams in. I built it the naive way first, then fixed it one
        stage at a time, with each fix a toggle in the demo and live numbers across the top. A benchmark runs every stage
        three times in Chrome at a 4× CPU slowdown, and the page shows the results. The chat itself moves the way claude.ai does, with values I
        measured from its CSS: a sent message rises on a spring, and new text sharpens in from a blur.
      </p>

      <h2>The four fixes</h2>
      <p>
        Only the row that changed renders, instead of every row on every token. Markdown is split into blocks so only
        the last one is parsed again. Rows off screen are skipped, with <code>content-visibility</code> or with a
        virtualized list. And the view stays pinned to the end only until you scroll up, instead of pulling you back
        down mid-sentence.
      </p>

      <h2>What mattered</h2>
      <p>
        Skipping off-screen rows did most of the work. With all four on, INP went from 1,528 ms to 48 ms, and frames over 50 ms
        went from 31 of 168 to 1 of 1,893. A virtualized list was faster still, but it keeps about ten rows in the page, so Ctrl+F
        can&apos;t find the rest. <code>content-visibility</code> keeps all 10,000, and find still reaches the first
        message. Memoizing markdown, the fix the streaming docs lead with, bought nothing measurable here, and the page
        says so.
      </p>

      <h2>What didn&apos;t work</h2>
      <p>
        My first <code>content-visibility</code> went on every row and barely helped. A trace showed Chrome checking each
        of the 10,000 rows against the viewport every frame, which cost more than the rendering it skipped. Chunks of 50
        rows fixed it. The page lists the rest: a flex column that relaid out the whole list on every token, a virtual
        list that rendered nothing on load, and a pin that wouldn&apos;t let go.
      </p>

      <p className="case__links">
        <a href={TRANSCRIPT_SITE}>Live demo</a> · <a href={TRANSCRIPT_REPO}>Source</a> ·{" "}
        <a href={`${TRANSCRIPT_REPO}/blob/main/DESIGN.md`}>Design doc</a>
      </p>
    </>
  );
}
