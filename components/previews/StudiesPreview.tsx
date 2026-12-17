/**
 * Summit's Alpine launch card from the interface studies, between the card study's resize handles.
 * Hovering completes one more task: the count turns from 8 to 9 and the bar fills to match.
 */
export function StudiesPreview() {
  return (
    <div
      className="preview studies-art"
      role="img"
      aria-label="Summit's Alpine launch project card from the interface studies, 8 of 12 tasks done, between two resize handles."
    >
      <div className="studies-art__card" aria-hidden="true">
        <div className="studies-art__project">
          <div className="studies-art__landscape" />
          <div className="studies-art__info">
            <strong>Alpine launch</strong>
            <span className="studies-art__faces">
              <span className="studies-art__avatar">ML</span>
              <span className="studies-art__avatar studies-art__avatar--1">JR</span>
              <span className="studies-art__avatar studies-art__avatar--2">AC</span>
            </span>
            <span className="studies-art__count">
              <span className="studies-art__now">8 of 12 tasks</span>
              <span className="studies-art__next">9 of 12 tasks</span>
            </span>
            <span className="studies-art__progress">
              <i />
            </span>
          </div>
        </div>
        <i className="studies-art__handle" />
        <i className="studies-art__handle studies-art__handle--end" />
      </div>
    </div>
  );
}
