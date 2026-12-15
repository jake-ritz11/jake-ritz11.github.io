import { Figure } from "@/components/media";

export function CardCollectionApp() {
  return (
    <>
      <Figure wide>
        <div className="phones">
          <img
            src="/media/card-home.webp"
            alt="Home: the collection's total value, down 3.4% over 30 days, a value chart with its high and low, and the cards that moved most, each with its change."
            width={920}
            height={2000}
            decoding="async"
          />
          <img
            src="/media/card-collection.webp"
            alt="Collection: 102 items split into raw, graded and sealed, then a grid of cards, slabs and a booster box, each with quantity, price and change."
            width={920}
            height={2000}
            decoding="async"
          />
        </div>
      </Figure>
      <p>
        I&apos;m building an iPhone app for trading-card collectors, designed around what they complain about in the apps
        they already use: prices with no source, scans that save the wrong printing, and collections you can&apos;t take
        with you.
      </p>

      <h2>The catalogue on the phone</h2>
      <p>The whole catalogue of 37,769 cards ships on the phone, so it works offline.</p>

      <h2>Checking prices</h2>
      <p>
        Before choosing price vendors I compared four of them, and that check turned up 1,479 printings showing another
        printing&apos;s price. I had it fixed the same day.
      </p>

      <h2>How I build it</h2>
      <p>
        I make the product and design calls and build it with Claude Code. The repo is private, but I&apos;m happy to walk
        you through it.
      </p>
    </>
  );
}
