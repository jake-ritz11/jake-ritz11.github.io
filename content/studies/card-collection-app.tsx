export function CardCollectionApp() {
  return (
    <>
      <section className="in-short" aria-labelledby="in-short">
        <h2 id="in-short">In short</h2>
        <ul>
          <li>A trading-card collection tracker, designed from what collectors complain about in the apps they use now.</li>
          <li>Two research rounds turned the complaints into 20 ranked fixes and an MVP cut to seven of them.</li>
          <li>Six build stages are written and unit-tested in code. None of it has run on a phone yet, and this page says so.</li>
        </ul>
      </section>

      <h2>The problem</h2>
      <p>
        The leading collection apps are well rated, so the complaints about them are a minority. They recur, though, and they
        cluster: prices that don&apos;t say where they came from, the wrong printing saved by a scan, collections you
        can&apos;t take with you, and paywalls on the size of your own collection. Out-featuring the market leader is a losing
        game. The question was which problems a small, calm app could fix that the large ones find hard to copy.
      </p>

      <h2>Research</h2>
      <p>
        I grouped complaints by theme, rating each for how often it came up and how much it damages the main job: knowing what
        you own and what it is worth. Sources were App Store and Play reviews, Trustpilot, collector forums, Hacker News, vendor
        docs and trade press, and about 350 posts on X. Reddit was out of reach of every tool I used, so it appears only where
        others quote it, and many comparison blogs are written by competing apps, so their accuracy numbers are treated as
        directional. Both limits are written at the top of the research.
      </p>
      <p>
        A second, independent round then checked the first: what it missed, where it disagreed, and which data sources it had
        actually verified. One fix the first round marked as blocked, showing the individual sales behind a price, turned out
        to be possible through a vendor that returns them per card, at a cost per view.
      </p>
      <div className="callout">
        <p className="callout__label">The positioning that came out of it</p>
        <p className="callout__text">
          A calm collection tracker you can trust. Every price says where it came from and when, every printing is confirmed
          before it&apos;s saved, your data lives on your device, and you can export it for free.
        </p>
      </div>

      <h2>Decisions</h2>
      <h3>Every value carries its provenance</h3>
      <p>
        Each price names its source, when it was pulled, the condition and printing it is for, and whether it is a market price
        or an estimate, with the rule for the estimate written out. That was the cheapest fix with the highest impact, so it
        is first.
      </p>
      <h3>The collection is local; prices are a cache</h3>
      <p>
        The collection lives on the device and works offline, with an account optional. Prices can&apos;t be kept forever under
        the data vendors&apos; terms, so they come from a small server that caches them and lets them expire. The code encodes
        that split: the local database is the truth for what you own, and prices sit in a cache with a staleness window.
      </p>
      <h3>A stack chosen around a Windows machine</h3>
      <p>
        I build on Windows, so there is no local iOS build. Expo with cloud builds was the only path to iOS from here, and it
        kept the same React and testing habits as Keystone. The app&apos;s theme is generated from Keystone&apos;s tokens, with
        lint rules that forbid color and spacing literals, the native version of Keystone&apos;s tokens-only rule.
      </p>

      <h2>Where it stands</h2>
      <ul>
        <li>Collection, value, grading status, alerts, an insurer-ready inventory PDF and a triage mode for old binders are written.</li>
        <li>The price server is built and tested in Node against fixtures: 87 Node tests and 36 Vitest tests, plus 44 Jest tests in the app.</li>
        <li>
          Nothing has run on a device. Several native modules have never been compiled here, so the next step is the first
          device run, not more features.
        </li>
      </ul>

      <h2>What I would do differently</h2>
      <p>
        Get a walking skeleton onto a real phone before the later stages. Every stage after the skeleton was built against
        tests alone, and a phone is where the first surprises will be.
      </p>
      <p className="muted">The repository is private while the app is in development. Ask me for a walkthrough.</p>
    </>
  );
}
