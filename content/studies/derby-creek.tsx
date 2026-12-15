import { Figure, PixelImage } from "@/components/media";
import { Trailer } from "@/components/Trailer";

const ESSAY = "https://medium.com/@jake.ritz11/why-i-banned-ai-from-my-game-studio-962daddecd8d";

export function DerbyCreek() {
  return (
    <>
      <Figure wide>
        <Trailer id="ntZrKBc3RKQ" title="the Derby Creek trailer" poster="/media/dc-trailer.webp" />
      </Figure>
      <p>
        Derby Creek is a cozy pixel-art roguelike about fly fishing. I started it on my own in 2024, and it&apos;s now Ritz
        Studios, a remote team of twelve. I&apos;m the designer and one of the programmers.
      </p>
      <p>
        It&apos;s named after a creek in Colorado&apos;s Flat Tops that&apos;s been in my family for three generations,
        where I learned to fly fish. We make it without AI, and I wrote about why in{" "}
        <a href={ESSAY}>Why I banned AI from my game studio</a>.
      </p>
      <p>
        It has 18,000 Steam wishlists. We&apos;re talking with publishers, and we&apos;ll keep going on our own if those
        don&apos;t work out. Release is planned for late 2027.
      </p>
      <Figure wide>
        <PixelImage
          src="/media/dc-cast.webp"
          alt="The angler casts into a river that winds through a pixel-art pine forest, with light falling through the trees."
          width={640}
          height={360}
        />
      </Figure>
      <p>
        <a href="https://store.steampowered.com/app/4007000/Derby_Creek/">Wishlist on Steam</a> ·{" "}
        <a href="https://www.derbycreekgame.com">derbycreekgame.com</a>
      </p>
    </>
  );
}
