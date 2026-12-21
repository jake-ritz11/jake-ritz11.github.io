import { Figure, ThemedImage } from "@/components/media";
import { STREAMING_REPO, STREAMING_SITE } from "@/content/site";

export function StreamingMarkdown() {
  return (
    <>
      <Figure wide>
        <ThemedImage
          light="/media/sm-demo-light.webp"
          dark="/media/sm-demo-dark.webp"
          alt="The demo at chunk 258 of 397, both panes side by side. Before shows the start of a table as a line of pipes and dashes; After shows nothing of the table yet. Above them, Before has shown raw syntax in 43 frames and After in none."
          width={2000}
          height={1125}
          priority
        />
      </Figure>
      <p>
        A chat reply in markdown gets rendered over and over while it&apos;s still half written. A table shows up as a
        line of pipes until its divider row arrives. A link shows its brackets and half a URL. Rendered the obvious way,
        the reply in this demo showed raw syntax in 59 of its 397 chunks.
      </p>
      <p>
        So I put the same reply in two panes. Before parses everything on every token and sets it as HTML. After has
        three fixes, each a switch, and there&apos;s a timeline you can drag to any moment of the stream.
      </p>

      <h2>The three fixes</h2>
      <p>
        First, a last line that could still turn into another block waits. A lone <code>1</code> might be a list, a
        lone dash might be a rule, and a table isn&apos;t a table until its divider row is done. Second, anything still
        open gets closed: bold, inline code, strikethrough, and a link whose URL hasn&apos;t arrived shows as a link that
        goes nowhere yet. Third, finished blocks are left alone, and the last one is updated in place instead of
        rebuilt.
      </p>
      <p>
        The closing part is the same idea as Vercel&apos;s remend, written from scratch here. remend doesn&apos;t handle
        tables, so holding them back is mine.
      </p>

      <h2>Each fix covers a different gap</h2>
      <p>
        Holding lines back stopped blocks changing kind. Closing syntax did the most for raw syntax. Neither got raw
        syntax to zero alone, and together they did, streaming by token and by character. That&apos;s in Chrome 159 on
        a desktop i9 at 60 tokens a second.
      </p>
      <p>
        Keeping finished blocks changed nothing you can see, and it&apos;s the only fix that keeps a selection. Without
        it every element was rebuilt on every chunk, 2,204 times in one reply, so anything you selected was gone a
        moment later.
      </p>

      <h2>Layout shift can&apos;t see it</h2>
      <p>
        Layout shift scored 0 in every run, Before included. Chrome only counts elements that were on screen in both
        frames and moved, and a rebuilt element counts as a new one. So the demo counts what a reader sees instead: raw
        syntax, blocks changing kind, and elements rebuilt.
      </p>

      <h2>What didn&apos;t work</h2>
      <p>
        My first version remounted each block the moment it stopped being the last one, because I&apos;d used two
        different components for the last block and the finished ones. That rebuilt 21 elements per reply for nothing.
      </p>
      <p>
        The closer passed when the reply streamed by token, then broke one character at a time. A link with its
        brackets closed and no URL yet showed as <code>[Vercel cache docs]</code>, and half of a closing{" "}
        <code>~~</code> got a full closer added after it. The token run had its own bug: the closing code fence read as
        an open inline code span. The test streams both ways now.
      </p>

      <p className="case__links">
        <a href={STREAMING_SITE}>Live demo</a> · <a href={STREAMING_REPO}>Source</a> ·{" "}
        <a href={`${STREAMING_REPO}/blob/main/DESIGN.md`}>Design doc</a>
      </p>
    </>
  );
}
