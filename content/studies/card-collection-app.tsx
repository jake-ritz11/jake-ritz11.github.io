import { RankedFixes } from "@/components/CardMedia";
import { Figure } from "@/components/media";

export function CardCollectionApp() {
  return (
    <>
      <section className="in-short" aria-labelledby="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          <li>An iPhone app for trading-card collectors, built around what collectors complain about in the apps they already use.</li>
          <li>
            The whole catalogue, 37,769 cards and 2,348 sealed products, ships on the phone. Your collection works offline and
            search takes milliseconds.
          </li>
          <li>
            Checking prices across four vendors turned up 1,479 printings showing another printing&apos;s price. I had it fixed
            the same day.
          </li>
        </ul>
      </section>

      <Figure
        wide
        caption="Home and Collection. Home leads with what your collection is worth over time and the cards that moved. Collection is everything you own, sorted by value."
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
        The big collection apps are well rated, so the complaints about them come from a minority. But they keep coming up, and
        they cluster: prices that don&apos;t say where they came from, a scan that saves the wrong printing, collections you
        can&apos;t take with you, and paywalls on the size of your own collection. Trying to out-feature the market leader is a
        losing game. So the question I asked was which of these a small, calm app could fix that the big ones would have a hard
        time copying.
      </p>

      <h2>Research</h2>
      <p>
        I grouped the complaints by theme and rated each one on how often it came up and how much it gets in the way of the
        main job: knowing what you own and what it&apos;s worth. I pulled from app store reviews, Trustpilot, collector forums,
        Hacker News, vendor docs, trade press and about 350 posts on X. Then a second, independent round checked the first:
        what it missed, where it disagreed, and which data sources it had verified. Together they ranked 20 fixes.
      </p>
      <Figure caption="The top of the ranking. Twenty fixes, each with its impact, how much work it is for one developer, and a call.">
        <RankedFixes />
      </Figure>
      <div className="callout">
        <p className="callout__label">Where that landed</p>
        <p className="callout__text">
          A calm collection tracker you can trust. Every price says where it came from and when, every printing gets confirmed
          before it&apos;s saved, your data lives on your device, and exporting it is free.
        </p>
      </div>

      <h2>How I build it</h2>
      <p>
        I make the product and design calls, and I build it with Claude Code. It works the way my day job does: I figure out
        what we need, write it up clearly, and let Claude handle a lot of the implementation while I focus on how it looks and
        feels. Every call is written down as a numbered decision, 294 so far, and each commit quotes the words I approved it
        with. So the history says why the app is the way it is, and who decided. Most of my design feedback starts as a gut
        reaction on the phone: a screen that looks like it came from a different app, a search that shows too much at once, a
        default sort that should be value instead of set.
      </p>

      <h2>Decisions</h2>
      <h3>The catalogue lives on the phone</h3>
      <p>
        Your collection is local and works offline. An account is optional. The whole catalogue ships with the app: 349 sets,
        37,769 cards, 48,771 printings and 2,348 sealed products, matched to TCGplayer ids for 99.5% of English cards and 96% of
        Japanese ones. I had collection search rewritten to filter before it joins, which took it from 140 ms to 13 ms on a
        20,000-card test collection.
      </p>
      <h3>Checking the prices</h3>
      <p>
        Before picking vendors, I compared raw and sealed prices for 66 cards and 15 products across four of them. Three agreed
        within 10% on 62 of 63 cards, since all three carry TCGplayer&apos;s price, but only two price each condition. The same
        check turned up a problem in our own catalogue: at least 1,479 printings were showing another printing&apos;s price,
        because two printings of a card shared one product row upstream. That got fixed the same day, and every price in the
        app says where it came from and when.
      </p>
      <h3>Slabs look like slabs</h3>
      <p>
        Graded cards are drawn as replicas of each grading company&apos;s real case. A graded price only counts when there are
        three or more sales in the last 30 days, so one weird sale can&apos;t set the value.
      </p>

      <h2>Where it stands</h2>
      <ul>
        <li>It runs on iPhone. Every change gets checked on the iPhone simulator and by 719 Jest tests across 118 suites.</li>
        <li>It&apos;s built from Keystone&apos;s tokens, generated into the app&apos;s theme, with lint rules that block color and spacing literals.</li>
        <li>Not released yet. The repo is private while it&apos;s in development, but I&apos;m happy to walk you through it.</li>
      </ul>
    </>
  );
}
