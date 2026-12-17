/**
 * The redesigned question card from the multiple-choice study, in Claude's own color tokens: options on the left,
 * a preview box on the right that shows the hero with the focused option's background. Hovering the card moves
 * focus from Subtle to Bold, and the box crossfades to that gradient.
 */
const OPTIONS = [
  ["A", "Subtle", "A soft wash from cream to blue"],
  ["B", "Bold", "Orange to purple, loud"],
  ["C", "Keep flat", "Plain white"],
];

const Hero = () => (
  <>
    <span className="qcard-art__title">Make the card show the change</span>
    <span className="qcard-art__btn">See the demos</span>
  </>
);

export function QuestionPreview() {
  return (
    <div
      className="preview qcard-art"
      role="img"
      aria-label="The redesigned question card: three hero backgrounds on the left, and a preview box on the right showing the hero with the focused one, a subtle gradient."
    >
      <div className="qcard-art__card" aria-hidden="true">
        <div className="qcard-art__q">Should the hero have a gradient?</div>
        <div className="qcard-art__split">
          <div className="qcard-art__list">
            {OPTIONS.map(([key, label, desc], i) => (
              <div key={key} className={`qcard-art__opt qcard-art__opt--${i}`}>
                <span className="qcard-art__badge">{key}</span>
                <span className="qcard-art__text">
                  <span className="qcard-art__label">
                    {label}
                    {i === 0 && <span className="qcard-art__pill">Recommended</span>}
                  </span>
                  <span className="qcard-art__desc">{desc}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="qcard-art__box">
            <div className="qcard-art__stage qcard-art__stage--subtle">
              <Hero />
            </div>
            <div className="qcard-art__stage qcard-art__stage--bold">
              <Hero />
            </div>
          </div>
        </div>
        <div className="qcard-art__opt qcard-art__else">
          <span className="qcard-art__badge">D</span>
          <span className="qcard-art__desc">Something else</span>
        </div>
        <div className="qcard-art__foot">
          <span>‹ 4 of 4 ›</span>
          <span>Skip</span>
        </div>
      </div>
    </div>
  );
}
