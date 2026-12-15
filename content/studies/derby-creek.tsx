import { Figure, PixelImage } from "@/components/media";
import { Trailer } from "@/components/Trailer";

const ESSAY = "https://medium.com/@jake.ritz11/why-i-banned-ai-from-my-game-studio-962daddecd8d";

export function DerbyCreek() {
  return (
    <>
      <Figure wide>
        <Trailer id="ntZrKBc3RKQ" title="the Derby Creek trailer" poster="/media/dc-trailer.webp" />
      </Figure>

      <h2>The game</h2>
      <p>
        Pick a rig, fish your way through each day, and spend what you earn on tackle. Every catch sets off a chain of your
        items, so a quiet bite can save a run.
      </p>
      <Figure wide>
        <PixelImage
          src="/media/dc-cast.webp"
          alt="The angler casts into a river that winds through a pixel-art pine forest, with light falling through the trees."
          width={640}
          height={360}
        />
      </Figure>

      <h2>My part</h2>
      <p>
        Founder, game designer and programmer. I started it on my own in 2024. Now it&apos;s Ritz Studios, a remote team of
        twelve.
      </p>

      <h2>The creek</h2>
      <p>
        Named after a creek in Colorado&apos;s Flat Tops that&apos;s been in my family for three generations. It&apos;s where I
        learned to fly fish.
      </p>
      <Figure wide>
        <PixelImage
          src="/media/dc-catch.webp"
          alt="A catch card for a Cutthroat Trout over the river: its length, then a column of bonuses from the player's tackle, adding up to a catch score of 929."
          width={640}
          height={360}
        />
      </Figure>

      <h2>No AI</h2>
      <p>
        A rule for the whole team since day one. Why, in <a href={ESSAY}>Why I banned AI from my game studio</a>.
      </p>

      <h2>Status</h2>
      <p>
        18,000 Steam wishlists. Talking with publishers, and going on our own if those don&apos;t work out. Release planned for
        late 2027.
      </p>
      <p>
        <a href="https://store.steampowered.com/app/4007000/Derby_Creek/">Wishlist on Steam</a> ·{" "}
        <a href="https://www.derbycreekgame.com">derbycreekgame.com</a>
      </p>
    </>
  );
}
