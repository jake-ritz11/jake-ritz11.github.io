/**
 * The release notes site's toolbar and newest release, in the site's own colors. Hovering picks the Fixed
 * chip: it fills in, and the release's notes change to its fixes. Each chosen chip is a filled copy over the
 * plain one, so the change is an opacity fade like the other cards.
 */
export function ReleaseNotesPreview() {
  return (
    <div
      className="preview rn-art"
      role="img"
      aria-label="The release notes site: kind chips with counts above release 2.1.352, its notes marked by kind."
    >
      <div className="rn-art__panel" aria-hidden="true">
        <div className="rn-art__chips">
          <span className="rn-art__chip">
            All <b>12,475</b>
            <span className="rn-art__fill rn-art__fill--all">
              All <b>12,475</b>
            </span>
          </span>
          <span className="rn-art__chip rn-art__chip--added">
            Added <b>1,375</b>
          </span>
          <span className="rn-art__chip rn-art__chip--fixed">
            Fixed <b>7,574</b>
            <span className="rn-art__fill rn-art__fill--fixed">
              Fixed <b>7,574</b>
            </span>
          </span>
        </div>
        <div className="rn-art__release">
          <div className="rn-art__rail">
            <strong>2.1.352</strong>
            <span className="rn-art__date">Dec 17, 2026</span>
          </div>
          <div className="rn-art__notes">
            <ul className="rn-art__now">
              <li className="rn-art__note--added">
                Added <code>/code-review --stack</code> to review a branch
              </li>
              <li className="rn-art__note--improved">
                Improved <code>/model</code> behind a Claude apps gateway
              </li>
              <li className="rn-art__note--fixed">
                Fixed <code>builtin: not found</code> lines in Bash output
              </li>
            </ul>
            <ul className="rn-art__next">
              <li className="rn-art__note--fixed">Fixed Claude in Chrome replacing a page</li>
              <li className="rn-art__note--fixed">Fixed git commands asking every time</li>
              <li className="rn-art__note--fixed">
                Fixed <code>builtin: not found</code> lines in Bash output
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
