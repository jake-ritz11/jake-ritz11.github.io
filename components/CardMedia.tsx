import { Badge } from "@keystone-ui/ui";
import { ThemedImage } from "./media";

/** The picture at the top of each project card. Keystone's is live markup. */
export function CardMedia({ slug }: { slug: string }) {
  switch (slug) {
    case "interface-studies":
      return (
        <img
          src="/media/ris-studies.webp"
          alt="The studies site: the heading Interface studies, filters for layout, motion, interaction and data, and the first two studies, a resizable project card and an easing curve."
          width={2000}
          height={1125}
          decoding="async"
        />
      );
    case "keystone":
      return <KeystoneSample />;
    case "agent-interface":
      return (
        <ThemedImage
          light="/media/agent-light.webp"
          dark="/media/agent-dark.webp"
          alt="The agent app: a plan with one step done, a proposed edit shown as a diff with Approve and Reject, and a preview of the website being edited."
          width={1280}
          height={800}
          priority
        />
      );
    case "derby-creek":
      return (
        <img
          src="/media/dc-fight.webp"
          alt="Derby Creek: the angler fights a hooked fish from the bank of a creek in a pine forest, with the catch bar along the bottom of the screen."
          width={2000}
          height={1125}
          decoding="async"
        />
      );
    case "card-collection-app":
      return (
        <div className="phones phones--card">
          <img
            src="/media/card-home.webp"
            alt="The app's Home screen: the collection's value with a 30-day chart, and the cards that moved most."
            width={920}
            height={2000}
            loading="eager"
            decoding="async"
          />
          <img
            src="/media/card-collection.webp"
            alt="The Collection screen: counts of raw, graded and sealed items, then a grid of cards and slabs with their prices."
            width={920}
            height={2000}
            loading="eager"
            decoding="async"
          />
        </div>
      );
    default:
      return null;
  }
}

const SWATCHES = ["bg", "surface", "surface-raised", "border", "text-muted", "text", "accent", "success", "danger"];

export function KeystoneSample() {
  return (
    <div className="sample" aria-label="Keystone's color tokens and type, drawn live in the current theme" role="img">
      <div className="sample__swatches" aria-hidden="true">
        {SWATCHES.map((s) => (
          <span key={s} className="sample__swatch" style={{ background: `var(--ks-color-${s})` }} />
        ))}
      </div>
      <div className="sample__type" aria-hidden="true">
        <span className="sample__aa">Aa</span>
        <span className="sample__mono">--ks-color-accent</span>
      </div>
      <div className="sample__badges" aria-hidden="true">
        <Badge tone="success" dot>
          Passing
        </Badge>
        <Badge tone="accent" dot pulse>
          Writing
        </Badge>
        <Badge>24 components</Badge>
      </div>
    </div>
  );
}

const FIXES = [
  ["1", "Price provenance on every value", "Do first"],
  ["2", "Confirm-first adding, printing picker", "Do first"],
  ["3", "Free, lossless export and import", "Do first"],
  ["4", "On-device collection, account optional", "Do first"],
];

export function RankedFixes() {
  return (
    <div className="fixes" role="img" aria-label="The top four of twenty ranked fixes from the research, each marked Do first.">
      <div className="fixes__head" aria-hidden="true">
        <span>#</span>
        <span>Fix</span>
        <span>Call</span>
      </div>
      {FIXES.map(([n, fix, call]) => (
        <div key={n} className="fixes__row" aria-hidden="true">
          <span>{n}</span>
          <span>{fix}</span>
          <span>{call}</span>
        </div>
      ))}
      <div className="fixes__more" aria-hidden="true">
        and 16 more, ranked by impact and effort
      </div>
    </div>
  );
}
