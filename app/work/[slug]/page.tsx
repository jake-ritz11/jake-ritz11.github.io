import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, projectBySlug } from "@/content/site";
import { STUDIES } from "@/content/studies";
import { ArrowUpRightIcon } from "@/components/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  const Body = STUDIES[slug];
  if (!project || !Body) notFound();

  return (
    <article className="page case wrap">
      <header className="case__header">
        <p className="case__kind">
          <Link href="/#work">Projects</Link> <span aria-hidden="true">/</span>{" "}
          {project.kind}
        </p>
        <div className="case__title">
          <h1>{project.title}</h1>
          {project.visit ? (
            <a className="case__visit" href={project.visit.href} target="_blank" rel="noopener noreferrer">
              {project.visit.label}
              <ArrowUpRightIcon />
            </a>
          ) : null}
        </div>
      </header>

      <div className="prose">
        <Body />
      </div>
    </article>
  );
}
