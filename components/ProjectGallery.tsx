"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import type { Project } from "@/content/site";

type View = "grid" | "list";

const ICONS: Record<View, string> = {
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",
};

function read(): View {
  try {
    return localStorage.getItem("projectView") === "list" ? "list" : "grid";
  } catch {
    return "grid";
  }
}

/** The project cards with the interface studies' filter pills and grid/list toggle. */
export function ProjectGallery({ projects, media }: { projects: Project[]; media: Record<string, ReactNode> }) {
  const groups = [...new Set(projects.flatMap((p) => p.groups ?? []))];
  const filters = ["Highlights", ...groups, "All projects"];
  const [selected, setSelected] = useState("Highlights");
  const [view, setView] = useState<View>("grid");

  useEffect(() => setView(read()), []);

  const choose = (v: View) => {
    setView(v);
    try {
      localStorage.setItem("projectView", v);
    } catch {
      // Storage can be blocked; the view still holds for this visit.
    }
  };

  const shown = projects.filter((p) =>
    selected === "All projects" ? true : selected === "Highlights" ? p.highlight : p.groups?.includes(selected),
  );

  return (
    <>
      <div className="coverbar">
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={selected === f} onClick={() => setSelected(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="views">
          {(Object.keys(ICONS) as View[]).map((k) => (
            <button
              key={k}
              type="button"
              className="views__button"
              aria-label={`${k} view`}
              aria-pressed={view === k}
              onClick={() => choose(k)}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={ICONS[k]} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <ul className={view === "list" ? "cards list" : "cards"} aria-live="polite">
        {shown.map((p) => (
          <li key={p.slug} className="card">
            <div className={`card__media card__media--${p.slug}`}>{media[p.slug]}</div>
            <div className="card__body">
              <h3 className="card__title">
                <Link href={`/work/${p.slug}/`} className="card__link">
                  {p.title}
                </Link>
                <span className="card__kind">{p.kind}</span>
              </h3>
              <p>{p.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
