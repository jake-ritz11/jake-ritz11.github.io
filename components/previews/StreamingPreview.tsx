/**
 * The streaming markdown study at chunk 54 of 397, the moment a link's URL is half there. At rest it
 * shows Before, which prints the brackets and turns the half URL into a link of its own. Hovering
 * fades to After, which shows the words as the link. The counts are from the study's benchmark.
 */
export function StreamingPreview() {
  return (
    <div
      className="preview sm-art"
      role="img"
      aria-label="A reply streaming in at chunk 54 of 397. Before shows the link as [Vercel cache docs](https://vercel.com/docs), with raw syntax in 59 of 397 chunks; After shows it as a link, Vercel cache docs, with raw syntax in none."
    >
      <div className="sm-art__panel" aria-hidden="true">
        <div className="sm-art__head">
          <span>Chunk 54 of 397</span>
          <span className="sm-art__stage">
            <span className="sm-art__now">Before</span>
            <span className="sm-art__next">After</span>
          </span>
        </div>
        <p className="sm-art__title">Moving the cache to the edge</p>
        <div className="sm-art__text">
          <p className="sm-art__now">
            Each page view waits on <code>getSession()</code>, which calls the auth service before anything streams.
            The [Vercel cache docs](<u>https://vercel.com/docs</u>
            <i className="sm-art__caret" />
          </p>
          <p className="sm-art__next">
            Each page view waits on <code>getSession()</code>, which calls the auth service before anything streams.
            The <u>Vercel cache docs</u>
            <i className="sm-art__caret" />
          </p>
        </div>
        <div className="sm-art__foot">
          <span>Raw syntax shown</span>
          <span className="sm-art__stage">
            <span className="sm-art__now">59 of 397 chunks</span>
            <span className="sm-art__next">0 of 397 chunks</span>
          </span>
        </div>
      </div>
    </div>
  );
}
