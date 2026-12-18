import { Badge } from "@keystone-ui/ui";
import { AgentPreview } from "./previews/AgentPreview";
import { CardAppPreview } from "./previews/CardAppPreview";
import { QuestionPreview } from "./previews/QuestionPreview";
import { StudiesPreview } from "./previews/StudiesPreview";

/** The picture at the top of each project card: live pieces of each project; Derby Creek and the release notes site are screenshots. */
export function CardMedia({ slug }: { slug: string }) {
  switch (slug) {
    case "interface-studies":
      return <StudiesPreview />;
    case "keystone":
      return (
        <div
          className="preview"
          role="img"
          aria-label="Keystone's color tokens and type in the page's theme; hovering shows its other theme."
        >
          <div className="ks-flip">
            <div
              className="ks-flip__face ks-flip__face--light"
              aria-hidden="true"
            >
              <KeystoneSample />
            </div>
            <div
              className="ks-flip__face ks-flip__face--dark"
              aria-hidden="true"
            >
              <KeystoneSample />
            </div>
          </div>
        </div>
      );
    case "agent-interface":
      return <AgentPreview />;
    case "derby-creek":
      return (
        <div className="derby-art">
          <img
            src="/media/dc-fight.webp"
            alt="Derby Creek: the angler fights a hooked fish from the bank of a creek in a pine forest, with the catch bar along the bottom of the screen."
            width={2000}
            height={1125}
            decoding="async"
          />
          {/* Shown on hover only, so it is decoration beside the first picture's description. */}
          <img
            className="derby-art__catch"
            src="/media/dc-catch.webp"
            alt=""
            width={2000}
            height={1125}
            loading="lazy"
            decoding="async"
          />
        </div>
      );
    case "release-notes-cms":
      return (
        <div className="derby-art">
          <img
            src="/media/rn-list.webp"
            alt="The release notes site: kind filters with counts, a search field and an Applies to menu above the newest release, 2.1.352, with its fixes listed beside a timeline."
            width={2000}
            height={1125}
            decoding="async"
          />
        </div>
      );
    case "card-collection-app":
      return <CardAppPreview />;
    case "question-card":
      return <QuestionPreview />;
    default:
      return null;
  }
}

const SWATCHES = [
  "bg",
  "surface",
  "surface-raised",
  "border",
  "text-muted",
  "text",
  "accent",
  "success",
  "danger",
];

export function KeystoneSample() {
  return (
    <div
      className="sample"
      aria-label="Keystone's color tokens and type, drawn live in the current theme"
      role="img"
    >
      <div className="sample__swatches" aria-hidden="true">
        {SWATCHES.map((s) => (
          <span
            key={s}
            className="sample__swatch"
            style={{ background: `var(--ks-color-${s})` }}
          />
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
    <div
      className="fixes"
      role="img"
      aria-label="The top four of twenty ranked fixes from the research, each marked Do first."
    >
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
