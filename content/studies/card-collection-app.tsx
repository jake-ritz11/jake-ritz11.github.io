import { Figure } from "@/components/media";
import { PhoneClip } from "@/components/PhoneClip";

export function CardCollectionApp() {
  return (
    <>
      <Figure wide>
        <div className="phones">
          <PhoneClip
            src="/media/card-app-home.mp4"
            poster="/media/card-app-home.webp"
            label="Home: scrubbing the collection's value chart across the past week, then scrolling the cards that moved most."
          />
          <PhoneClip
            src="/media/card-app-collection.mp4"
            poster="/media/card-app-collection.webp"
            label="Collection: switching between raw, graded and sealed, then opening a PSA 10 Umbreon VMAX and its graded prices."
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
      <Figure>
        <div className="phones">
          <PhoneClip
            src="/media/card-app-offline-search.mp4"
            poster="/media/card-app-offline-search.webp"
            label="Searching for pikachu with the price server stopped: 247 cards come back from the catalogue on the phone."
          />
        </div>
      </Figure>

      <h2>Checking prices</h2>
      <p>
        Before choosing price vendors I compared four of them, and that check turned up 1,479 printings showing another
        printing&apos;s price. I had it fixed the same day.
      </p>
      <Figure>
        <div className="phones">
          <PhoneClip
            src="/media/card-app-price-receipt.mp4"
            poster="/media/card-app-price-receipt.webp"
            label="Tapping a near mint price opens its price receipt: the source, the date, the condition and printing, and eBay's median and last sale."
          />
        </div>
      </Figure>

      <h2>How I build it</h2>
      <p>
        I make the product and design calls and build it with Claude Code. The repo is private, but I&apos;m happy to walk
        you through it.
      </p>
    </>
  );
}
