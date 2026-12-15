import { RankedFixes } from "@/components/CardMedia";
import { Figure } from "@/components/media";

export function CardCollectionApp() {
  return (
    <>
      <section className="in-short" aria-labelledby="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          <li>An iPhone app for trading-card collectors, designed from what collectors complain about in the apps they use now.</li>
          <li>
            A catalogue of 37,769 cards and 2,348 sealed products ships on the phone, so the collection works offline and searches
            in milliseconds.
          </li>
          <li>
            Checking prices across four vendors found 1,479 printings showing another printing&apos;s price. It was fixed the same
            day.
          </li>
        </ul>
      </section>

      <Figure
        wide
        caption="Home and Collection. Home leads with value over time and the cards that moved; Collection is the catalogue, sorted by value."
      >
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

      <h2>The problem</h2>
      <p>
        The leading collection apps are well rated, so the complaints about them come from a minority. They recur, though, and
        they cluster: prices that don&apos;t say where they came from, the wrong printing saved by a scan, collections you
        can&apos;t take with you, and paywalls on the size of your own collection. Out-featuring the market leader is a losing
        game, so the question was which problems a small, calm app could fix that the large ones find hard to copy.
      </p>

      <h2>Research</h2>
      <p>
        I grouped complaints by theme and rated each for how often it came up and how much it damages the main job: knowing
        what you own and what it&apos;s worth. The sources were app store reviews, Trustpilot, collector forums, Hacker News,
        vendor docs, trade press, and about 350 posts on X. A second, independent round then checked the first: what it
        missed, where it disagreed, and which data sources it had verified. Together they ranked 20 fixes.
      </p>
      <Figure caption="The top of the ranking. Twenty fixes, each with its impact, its effort for one developer, and a call.">
        <RankedFixes />
      </Figure>
      <div className="callout">
        <p className="callout__label">The positioning that came out of it</p>
        <p className="callout__text">
          A calm collection tracker you can trust. Every price says where it came from and when, every printing is confirmed
          before it&apos;s saved, your data lives on your device, and you can export it for free.
        </p>
      </div>

      <h2>How I build it</h2>
      <p>
        I make the product and design calls, and I build it with Claude Code. Every call is written down as a numbered decision,
        294 so far, and each commit quotes the words I approved it with, so the history says why the app is the way it is and
        who decided. Most of my design feedback starts as a reaction on the phone: a screen that looks like it came from a
        different app, a search that shows too much at once, a default sort that should be value instead of set.
      </p>

      <h2>Decisions</h2>
      <h3>The catalogue lives on the phone</h3>
      <p>
        The collection is local and works offline, with an account optional. The whole catalogue ships with the app: 349 sets,
        37,769 cards, 48,771 printings and 2,348 sealed products, matched to TCGplayer ids for 99.5% of English cards and 96% of
        Japanese ones. Collection search was rewritten to filter before it joins, which took it from 140 ms to 13 ms on a
        20,000-card test collection.
      </p>
      <h3>Prices are checked, not trusted</h3>
      <p>
        Before choosing vendors, I compared raw and sealed prices for 66 cards and 15 products across four of them. Three agreed
        within 10% on 62 of 63 cards, because all three carry TCGplayer&apos;s price, but only two price each condition. The same
        check found a fault in the catalogue: at least 1,479 printings showed another printing&apos;s price, because two
        printings of a card shared one product row upstream. It was fixed the same day, and every price in the app now says
        where it came from and when.
      </p>
      <h3>Slabs look like slabs</h3>
      <p>
        Graded cards are drawn as replicas of each grading company&apos;s real case, and a graded price counts only when there
        are three or more sales in the last 30 days, so one odd sale can&apos;t set a value.
      </p>

      <h2>Where it stands</h2>
      <ul>
        <li>Runs on iPhone. Each change is checked on the iPhone simulator and by 719 Jest tests across 118 suites.</li>
        <li>Built from Keystone&apos;s tokens, generated into the app&apos;s theme, with lint rules that forbid color and spacing literals.</li>
        <li>Not yet released. The repository is private while it&apos;s in development; ask me for a walkthrough.</li>
      </ul>
    </>
  );
}
