/**
 * The redesigned question card from the multiple-choice study, in Claude's own colour tokens: options on the left,
 * a preview box on the right that plays the focused option's logo reveal. Hovering the card moves focus from
 * Fade up to Letter stagger, and the box plays that one instead.
 */
const OPTIONS = [
  ["A", "Fade up", "Rises 14px, settles softly"],
  ["B", "Letter stagger", "Each letter 80ms after the last"],
  ["C", "Mask wipe", "A hard edge reveals it"],
  ["D", "No animation", "Stays as it is today"],
];

const Logo = () => (
  <span className="qcard-art__logo">
    {"Ritz".split("").map((c, i) => (
      <span key={i}>{c}</span>
    ))}
    <b>.</b>
  </span>
);

export function QuestionPreview() {
  return (
    <div
      className="preview qcard-art"
      role="img"
      aria-label="The redesigned question card: four ways to reveal a logo on the left, and a preview box on the right playing the focused one, Fade up."
    >
      <div className="qcard-art__card" aria-hidden="true">
        <div className="qcard-art__q">Which reveal should the logo use?</div>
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
            <div className="qcard-art__stage qcard-art__stage--fade">
              <Logo />
            </div>
            <div className="qcard-art__stage qcard-art__stage--stagger">
              <Logo />
            </div>
          </div>
        </div>
        <div className="qcard-art__opt qcard-art__else">
          <span className="qcard-art__badge">E</span>
          <span className="qcard-art__desc">Something else</span>
        </div>
        <div className="qcard-art__foot">
          <span>‹ 1 of 4 ›</span>
          <span>Skip</span>
        </div>
      </div>
    </div>
  );
}
