import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, projectBySlug } from "@/content/site";
import { CaseLength } from "@/components/CaseLength";
import { STUDIES, STUDIES_LONG } from "@/content/studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  const Body = STUDIES[slug];
  const Long = STUDIES_LONG[slug];
  if (!project || !Body || !Long) notFound();

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length]!;

  return (
    <article className="page case">
      <header className="case__header">
        <p className="case__kind">
          <Link href="/#work">Case studies</Link> / {project.kind}
        </p>
        <h1>{project.title}</h1>
        <p className="case__summary">{project.summary}</p>
        <dl className="case__meta">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>{project.when}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>
        {project.links.length > 0 ? (
          <p className="case__links">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} className="case__link">
                {l.label}
                <span aria-hidden="true"> ↗</span>
              </a>
            ))}
          </p>
        ) : null}
      </header>

      <CaseLength short={<Body />} long={<Long />} />

      <nav className="case__next" aria-label="Next case study">
        <span className="muted">Next case study</span>
        <Link href={`/work/${next.slug}/`}>{next.title}</Link>
      </nav>
    </article>
  );
}
