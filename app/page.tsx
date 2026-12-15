import Link from "next/link";
import { CardMedia } from "@/components/CardMedia";
import { OTHER_WORK, PROJECTS, SITE, WRITING } from "@/content/site";

export default function Home() {
  return (
    <div className="page">
      <section className="intro" aria-labelledby="intro-title">
        <h1 id="intro-title">{SITE.name}</h1>
        <p className="intro__lede">
          I&apos;m a design engineer. I like building the interface and everything under it that makes it hold up: the system,
          the tests, the accessibility. Right now that&apos;s a design system with a screen reader in its CI, an app for studying
          how people work with a coding agent, an iPhone app for card collectors, and a game I design and program at my own
          studio.
        </p>
        <p className="intro__status">I&apos;m open to design engineer and frontend roles.</p>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <h2 id="work-title">Case studies</h2>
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
                <dl className="card__meta">
                  <div>
                    <dt>Role</dt>
                    <dd>{p.role}</dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>{p.result}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="other-title">
        <h2 id="other-title">Other work</h2>
        <ul className="list">
          {OTHER_WORK.map((w) => (
            <li key={w.title} className="list__item">
              <span className="list__title">{w.href ? <a href={w.href}>{w.title}</a> : w.title}</span>
              <span className="list__text">{w.description}</span>
              <span className="list__when">{w.when}</span>
            </li>
          ))}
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
    </div>
  );
}
