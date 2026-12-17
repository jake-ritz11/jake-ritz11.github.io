import { CardMedia } from "@/components/CardMedia";
import { RitzMotion } from "@/components/RitzMotion";
import { ProjectGallery } from "@/components/ProjectGallery";
import { PROJECTS, SITE, WRITING } from "@/content/site";

export default function Home() {
  return (
    <div className="page wrap">
      <section className="intro" aria-labelledby="intro-title">
        <div>
          <h1 id="intro-title">{SITE.name}</h1>
          <p className="intro__lede">
            Design and frontend engineer, with full-stack experience. Part-time
            game developer at Ritz Studios, making Derby Creek.
          </p>
          <p className="intro__status">
            Open to design engineer and frontend roles.
          </p>
        </div>
        <RitzMotion />
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <h2 id="work-title">Projects</h2>
        <ProjectGallery
          projects={PROJECTS}
          media={Object.fromEntries(
            PROJECTS.map((p) => [
              p.slug,
              <CardMedia key={p.slug} slug={p.slug} />,
            ]),
          )}
        />
      </section>

      <section id="writing" className="section" aria-labelledby="writing-title">
        <h2 id="writing-title">Writing</h2>
        <ul className="posts">
          {WRITING.map((w) => (
            <li key={w.href}>
              <a href={w.href}>{w.title}</a>
              <span className="posts__date">{w.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="now" className="section" aria-labelledby="now-title">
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
