import Link from "next/link";
import { CardMedia } from "@/components/CardMedia";
import { PROJECTS, SITE, WRITING } from "@/content/site";

export default function Home() {
  return (
    <div className="page">
      <section className="intro" aria-labelledby="intro-title">
        <h1 id="intro-title">{SITE.name}</h1>
        <p className="intro__lede">
          Design and frontend engineer, with full-stack experience. Part-time game developer at Ritz Studios, making Derby
          Creek.
        </p>
        <p className="intro__status">Open to design engineer and frontend roles.</p>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <h2 id="work-title">Projects</h2>
        <ul className="cards">
          {PROJECTS.map((p) => (
            <li key={p.slug} className="card">
              <div className="card__media">
                <CardMedia slug={p.slug} />
              </div>
              <div className="card__body">
                <p className="card__kind">
                  {p.kind} · {p.when}
                </p>
                <h3 className="card__title">
                  <Link href={`/work/${p.slug}/`} className="card__link">
                    {p.title}
                  </Link>
                </h3>
                <p>{p.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="building-title">
        <h2 id="building-title">Building</h2>
        <ul className="list">
          <li className="list__item list__item--writing">
            <span className="list__title">
              <Link href="/craft/">Craft</Link>
            </span>
            <span className="list__text">Interface pieces from my projects, running live.</span>
          </li>
        </ul>
      </section>

      <section id="writing" className="section" aria-labelledby="writing-title">
        <h2 id="writing-title">Writing</h2>
        <ul className="list">
          {WRITING.map((w) => (
            <li key={w.href} className="list__item list__item--writing">
              <span className="list__title">
                <a href={w.href}>{w.title}</a>
              </span>
              <span className="list__text">{w.summary}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="now-title">
        <h2 id="now-title">Now</h2>
        <div className="now">
          {SITE.now.map((line) => (
            <p key={line.text}>
              {line.text}
              {line.link ? (
                <>
                  {" "}
                  <a href={line.link.href}>{line.link.label}</a>.
                </>
              ) : null}
            </p>
          ))}
        </div>
      </section>

      <p className="signoff">
        {SITE.signoff} <span className="muted">{SITE.signoffYear}</span>
      </p>
    </div>
  );
}
