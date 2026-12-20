/**
 * The transcript study's headline numbers, from its benchmark at a 4x CPU slowdown. At rest the naive
 * baseline: a slow INP and tall frame bars. Hovering fades to all four fixes on: the bars drop to the floor.
 * The bars sketch the measured p50 / p95 / p99 shape; the numbers are the measured ones.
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
      aria-label="Measured on 10,000 messages at a 4x CPU slowdown: INP 1,856 ms and a 1,829 ms p95 frame naive, 40 ms and 14 ms with all four fixes."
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
            1,856 <small>ms</small>
          </span>
          <span className="tr-art__next">
            40 <small>ms</small>
          </span>
        </div>
        <div className="tr-art__chart">
          <Bars heights={NAIVE} className="tr-art__now" />
          <Bars heights={FIXED} className="tr-art__next" />
        </div>
        <div className="tr-art__foot">
          <span>Frame times</span>
          <span className="tr-art__stage">
            <span className="tr-art__now">p95 1,829 ms</span>
            <span className="tr-art__next">p95 14 ms</span>
          </span>
        </div>
      </div>
    </div>
  );
}
