/**
 * The transcript study's headline numbers, from its benchmark at a 4x CPU slowdown. At rest the naive
 * baseline: a slow INP and tall frame bars. Hovering fades to all four fixes on: the bars drop to the floor.
 * The bars are a sketch of slow and fast frames; the numbers are the measured ones.
 */
const NAIVE = [38, 64, 22, 92, 48, 30, 100, 56, 26, 72, 40, 86, 34, 60, 96, 44, 28, 68, 52, 80];
const FIXED = [3, 3, 4, 3, 3, 5, 3, 3, 4, 3, 3, 3, 6, 3, 3, 4, 3, 3, 3, 4];

function Bars({ heights, className }: { heights: number[]; className: string }) {
  return (
    <div className={`tr-art__bars ${className}`}>
      {heights.map((h, i) => (
        <i key={i} style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

export function TranscriptPreview() {
  return (
    <div
      className="preview tr-art"
      role="img"
      aria-label="Measured on 10,000 messages at a 4x CPU slowdown: INP 1,528 ms and 31 of 168 frames over 50 ms naive; 48 ms and 1 of 1,893 with all four fixes."
    >
      <div className="tr-art__panel" aria-hidden="true">
        <div className="tr-art__head">
          <span className="tr-art__label">INP · 10,000 messages · 4× slower CPU</span>
          <span className="tr-art__stage">
            <span className="tr-art__now">Naive</span>
            <span className="tr-art__next">All four fixes</span>
          </span>
        </div>
        <div className="tr-art__value">
          <span className="tr-art__now">
            1,528 <small>ms</small>
          </span>
          <span className="tr-art__next">
            48 <small>ms</small>
          </span>
        </div>
        <div className="tr-art__chart">
          <Bars heights={NAIVE} className="tr-art__now" />
          <Bars heights={FIXED} className="tr-art__next" />
        </div>
        <div className="tr-art__foot">
          <span>Frames over 50 ms</span>
          <span className="tr-art__stage">
            <span className="tr-art__now">31 of 168</span>
            <span className="tr-art__next">1 of 1,893</span>
          </span>
        </div>
      </div>
    </div>
  );
}
