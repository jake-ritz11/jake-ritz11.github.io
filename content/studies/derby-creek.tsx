import { Figure, PixelImage } from "@/components/media";

const ESSAY = "https://medium.com/@jake.ritz11/why-i-banned-ai-from-my-game-studio-962daddecd8d";

export function DerbyCreek() {
  return (
    <>
      <section className="in-short" aria-labelledby="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          <li>A cozy pixel-art roguelike about fly fishing. I founded Ritz Studios to make it, and I design and program it.</li>
          <li>18,000 people have wishlisted it on Steam.</li>
          <li>
            We&apos;re talking with publishers. If none of those work out, we&apos;ll keep going ourselves. The release is planned
            for late 2027.
          </li>
        </ul>
      </section>

      <h2>Why this game</h2>
      <p>
        Derby Creek is named after a creek in the Flat Tops of Colorado that has been in my family for three generations.
        It&apos;s where I learned to fish, and later to fly fish. The game tries to give some of that place to people who will
        never stand in it: calm morning casts, the tug of a catch you can&apos;t see yet, and fish that only surface once in a
        while.
      </p>
      <Figure wide caption="Casting into the river. Every run is a different stretch of water.">
        <PixelImage
          src="/media/dc-cast.webp"
          alt="The angler casts into a river that winds through a pixel-art pine forest, with light falling through the trees."
          width={640}
          height={360}
        />
      </Figure>

      <h2>What I do</h2>
      <p>
        I&apos;m the game&apos;s designer and one of its programmers. I decide what a run is, what the player builds, and how it
        should feel to catch something, and then I write a lot of the code that makes it so. I also run the studio, which means
        the team, the Steam page, the Kickstarter, and now the conversations with publishers.
      </p>
      <p>
        The design in one breath: you pick a rig, fish your way through each day, and spend what you earn on tackle between days.
        The tackle you pack decides the fly you throw, and every catch sets off a chain of your items, one after another, so a
        quiet bite can turn into the catch that saves a run.
      </p>
      <Figure wide caption="A catch. Each piece of tackle that fired is listed with what it added.">
        <PixelImage
          src="/media/dc-catch.webp"
          alt="A catch card for a Cutthroat Trout over the river: its length, then a column of bonuses from the player's tackle, adding up to a catch score of 929."
          width={640}
          height={360}
        />
      </Figure>

      <h2>How we make it</h2>
      <p>
        Ritz Studios is a small team of programmers and artists, and the game&apos;s art is drawn by people. I wrote about why
        in <a href={ESSAY}>Why I banned AI from my game studio</a>.
      </p>

      <h2>Where it stands</h2>
      <ul>
        <li>18,000 Steam wishlists so far.</li>
        <li>In talks with publishers; if those don&apos;t work out, we continue on our own.</li>
        <li>Release planned for late 2027.</li>
      </ul>
      <p>
        <a href="https://store.steampowered.com/app/4007000/Derby_Creek/">Wishlist on Steam</a> ·{" "}
        <a href="https://www.derbycreekgame.com">derbycreekgame.com</a>
      </p>
    </>
  );
}
