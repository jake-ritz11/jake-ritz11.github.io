/**
 * The interface studies' own cover for the card study: Summit's Alpine launch card between two
 * resize handles. Hovering the project card widens it, as hovering the study does on that site.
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
            <span className="studies-art__count">8 of 12 tasks</span>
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
