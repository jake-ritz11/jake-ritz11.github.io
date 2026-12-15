import { Figure, PixelImage } from "@/components/media";

export function DerbyCreek() {
  return (
    <>
      <section className="in-short" aria-labelledby="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          <li>
            A roguelike fishing game in Godot: a run is four trips of three days, and each day you have to beat a score wall
            with the tackle you have built.
          </li>
          <li>I founded Ritz Studios to make it, and I have made the most commits on the team.</li>
          <li>
            Ten rigs, each changing one rule of the fishing loop, all through one base class whose defaults are the plain
            game.
          </li>
        </ul>
      </section>

      <h2>The game</h2>
      <p>
        Derby Creek is named after a creek in the Flat Tops of Colorado that has been in my family for three generations. In
        the game you pick a rig, which is the run&apos;s class, fish through the day, and spend what you earn on tackle between
        days. The equipped tackle&apos;s tags decide the fly you fish, and every catch sets off a cascade, with items firing one
        by one to turn a small catch into a large score.
      </p>
      <Figure
        wide
        caption="A catch. The card lists each piece of tackle that fired and what it added; the tackle box sits on the left."
      >
        <PixelImage
          src="/media/dc-catch.webp"
          alt="A catch card for a Cutthroat Trout over the river: its length, then a column of bonuses from the size, sunscreen, studded boots and life jacket, adding up to a catch score of 929."
          width={640}
          height={360}
        />
      </Figure>

      <h2>My role</h2>
      <p>
        I&apos;m the founder of Ritz Studios LLC and work on the game with a small team of programmers and artists. I write
        gameplay and UI code, design systems like the rigs and the shop, and build the tooling the team works in. I work with
        Claude Code every day, and much of that tooling exists so its changes, and mine, are checked before they reach anyone
        else.
      </p>

      <h2>Decisions</h2>
      <h3>One base class where every default is the plain game</h3>
      <p>
        Each rig has a signature mechanic, written as a
        subclass of a single <code>RigBehavior</code> class. Every method on it is a hook whose default is the game&apos;s normal
        behavior, so a rig with no mechanic plays exactly like the plain game, and each of the ten rigs overrides only the rule
        it changes. Which behavior a rig gets is a column in the game&apos;s data sheet, so a rig can be re-pointed without
        touching code.
      </p>
      <h3>Data the designers can edit</h3>
      <p>
        Fish, tackle, rigs and prices live in a Google Sheet that syncs to JSON and loads into typed resources at startup, so
        balance passes don&apos;t need a programmer. The cost showed up as a bug that took a question to find: every fish
        fought with the same movement pattern. The loader had never copied each fish&apos;s key from the sheet, so all 40
        species hashed the same empty string into the same seed. The fix stamps the key, and each hooked fish now also rolls
        its own fight seed, so a seeded run still replays its fights in order.
      </p>
      <Figure caption="The tackle box. Each item's text comes from the data sheet, parsed into the effects the score cascade runs.">
        <PixelImage
          src="/media/dc-tackle.webp"
          alt="The tackle grid open beside the river, with a tooltip for an item called Snake Bill describing its fly type and effects."
          width={640}
          height={360}
        />
      </Figure>
      <h3>A gate between the tooling and the team</h3>
      <p>
        The team&apos;s branch holds game code only; my working branch also holds the tooling. A script moves finished game
        commits across and refuses to finish unless the result compiles headless. I built it after a demo branch reached
        playtesters missing one commit: a change that used a new enum value went across, the one that added it did not, and
        the build could not start a run.
      </p>

      <h2>Results</h2>
      <ul>
        <li>
          The <a href="https://store.steampowered.com/app/4007000/Derby_Creek/">Steam page</a> and{" "}
          <a href="https://www.kickstarter.com/projects/ritzstudios/derby-creek">Kickstarter</a> are live.
        </li>
        <li>
          51 headless diagnostic scenes check gameplay systems, alongside lint, format and a script-validation pass that loads
          every script in the project.
        </li>
        <li>Playtest builds go out to testers from the team branch.</li>
      </ul>

      <h2>What isn&apos;t done</h2>
      <p>
        There is no release date. The rigs are being reworked one at a time from playtest feedback, and their balance numbers
        are still waiting on more playtests.
      </p>
      <p>
        <a href="https://www.derbycreekgame.com">derbycreekgame.com</a> ·{" "}
        <a href="https://www.derbycreekgame.com/news/how-were-designing-the-ui-of-derby-creek.html">
          Devlog: designing the UI
        </a>
      </p>
    </>
  );
}
