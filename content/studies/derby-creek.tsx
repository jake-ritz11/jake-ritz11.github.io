import { Figure } from "@/components/media";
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

      <h2>Fishing</h2>
      <p>You fight each fish on a catch bar. Its card then shows the tackle that scored it.</p>
      <Figure wide>
        <img src="/media/dc-fight.webp" alt="The angler fights a hooked fish from the bank of a creek in a pine forest, with the catch bar along the bottom of the screen." width={2000} height={1125} loading="lazy" decoding="async" />
      </Figure>
      <Figure wide>
        <img src="/media/dc-catch.webp" alt="A Northern Pike caught in the rain. Its card lists the length, 37.61 in, and the tackle that scored it, Solid Take, Floatant Bottle and Lucky Coin, for a catch score of 493. The open tackle box sits to the left." width={2000} height={1125} loading="lazy" decoding="async" />
      </Figure>

      <h2>The creek</h2>
      <p>
        It&apos;s named after a creek in Colorado&apos;s Flat Tops that&apos;s been in my family for three generations,
        where I learned to fly fish. We make it without AI, and I wrote about why in{" "}
        <a href={ESSAY}>Why I banned AI from my game studio</a>.
      </p>
      <Figure wide>
        <img src="/media/dc-night.webp" alt="At night the angler stands by a campfire on a point of land between two dark rivers, the only light on the screen." width={2000} height={1125} loading="lazy" decoding="async" />
      </Figure>

      <h2>Where it is</h2>
      <p>
        It has 18,000 Steam wishlists. We&apos;re talking with publishers, and we&apos;ll keep going on our own if those
        don&apos;t work out. Release is planned for late 2027.
      </p>

      <p className="case__links">
        <a href="https://store.steampowered.com/app/4007000/Derby_Creek/">Wishlist on Steam</a> ·{" "}
        <a href="https://www.derbycreekgame.com">derbycreekgame.com</a>
      </p>
    </>
  );
}
