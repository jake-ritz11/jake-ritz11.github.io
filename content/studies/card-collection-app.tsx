import { RankedFixes } from "@/components/CardMedia";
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
            loading="lazy"
            decoding="async"
          />
          <img
            src="/media/card-collection.webp"
            alt="Collection: 102 items split into raw, graded and sealed, then a grid of cards, slabs and a booster box, each with quantity, price and change."
            width={920}
            height={2000}
            loading="lazy"
            decoding="async"
          />
        </div>
      </Figure>

      <h2>What collectors complain about</h2>
      <p>
        Prices with no source. Scans that save the wrong printing. Collections you can&apos;t take with you. Paywalls on how
        big your collection can get.
      </p>

      <h2>Ranking the fixes</h2>
      <p>
        Complaints from app stores, Trustpilot, forums, Hacker News, trade press and about 350 posts on X, rated by how often
        they came up and how much they hurt. A second round checked the first. 20 fixes came out of it.
      </p>
      <Figure>
        <RankedFixes />
      </Figure>

      <h2>Catalogue on the phone</h2>
      <p>
        349 sets, 37,769 cards, 48,771 printings and 2,348 sealed products, all offline. Search went from 140 ms to 13 ms on a
        20,000-card collection.
      </p>

      <h2>Checked prices</h2>
      <p>
        Four vendors compared on 66 cards and 15 products. The check found 1,479 printings showing another printing&apos;s
        price, fixed the same day. Every price shows where it came from.
      </p>

      <h2>Slabs</h2>
      <p>Drawn as each grading company&apos;s real case. A graded price needs 3 or more sales in 30 days.</p>

      <h2>How I build it</h2>
      <p>
        The product and design calls are mine, and Claude Code writes a lot of the implementation. 294 numbered decisions so
        far, and each commit quotes the words I approved it with.
      </p>

      <h2>Status</h2>
      <p>
        Runs on iPhone. 719 Jest tests in 118 suites. Built on Keystone&apos;s tokens. The repo is private, but I&apos;m happy to
        walk you through it.
      </p>
    </>
  );
}
