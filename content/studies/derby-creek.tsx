import { Figure, PixelImage } from "@/components/media";
import { Trailer } from "@/components/Trailer";

const ESSAY = "https://medium.com/@jake.ritz11/why-i-banned-ai-from-my-game-studio-962daddecd8d";

export function DerbyCreek() {
  return (
    <>
      <Figure wide caption="The official trailer. The player loads from YouTube only when you press play.">
        <Trailer id="ntZrKBc3RKQ" title="the Derby Creek trailer" poster="/media/dc-trailer.webp" />
      </Figure>

      <section className="in-short" aria-labelledby="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          <li>
            A cozy pixel-art roguelike about fly fishing. I started it on my own in 2024, and now it&apos;s Ritz Studios, a fully
            remote team of twelve. I design and program it.
          </li>
          <li>No AI on this project. That was a choice I made on day one.</li>
          <li>
            18,000 Steam wishlists. We&apos;re talking with publishers, and if none of those work out we&apos;ll keep going
            ourselves. Release is planned for late 2027.
          </li>
        </ul>
      </section>

      <h2>Why this game</h2>
      <p>
        During COVID I got really into game jams, Brackeys on itch.io most of all. Something about the constraint and the
        scrappiness of it reminded me why I got into programming in the first place, and that never went away. So in 2024 I
        started building a game I&apos;d been thinking about for a while, in Godot, from scratch.
      </p>
      <p>
        It&apos;s named after a creek in the Flat Tops of Colorado that&apos;s been in my family for three generations. It&apos;s
        where I learned to fish, and later to fly fish. I want the game to give some of that place to people who will never
        stand in it:
        calm morning casts, the tug of a catch you can&apos;t see yet, and fish that only surface once in a while.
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
        should feel to catch something, and then I write a lot of the code that makes it happen. I also run the studio: the
        team, the Steam page, the Kickstarter, and now the conversations with publishers.
      </p>
      <p>
        The short version of the design is this. You pick a rig, fish your way through each day, and spend what you earn on
        tackle between days.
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

      <h2>No AI, on purpose</h2>
      <p>
        I use Claude every day as a frontend engineer at my day job, so I knew exactly what it could do. When I tried it for game
        work early on, it helped with math and some logic. But so much of what makes a game good is the feel of it: the rhythm,
        the moment something finally clicks. You can&apos;t prompt your way into that. You have to play it, adjust it, break it
        and try again until it feels right.
      </p>
      <p>
        So from day one I told everyone on the team: no AI on this project. Building that way meant opening documentation and
        watching tutorials three times until things clicked. It&apos;s been one of the most enjoyable things I&apos;ve done
        professionally in years, and it reconnected me with why I got into this. I want every decision in Derby Creek to have
        come from a person. I wrote the longer version, with both sides of the argument, in <a href={ESSAY}>Why I banned AI from my game studio</a>.
      </p>

      <h2>Where it stands</h2>
      <ul>
        <li>18,000 Steam wishlists so far.</li>
        <li>We&apos;re talking with publishers. If those don&apos;t work out, we&apos;ll keep going on our own.</li>
        <li>Release planned for late 2027.</li>
      </ul>
      <p>
        <a href="https://store.steampowered.com/app/4007000/Derby_Creek/">Wishlist on Steam</a> ·{" "}
        <a href="https://www.derbycreekgame.com">derbycreekgame.com</a>
      </p>
    </>
  );
}
