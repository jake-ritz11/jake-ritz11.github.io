import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="page prose about">
      <h1>About</h1>
      <p className="intro__lede">
        I&apos;m Jake Ritz, a design engineer. I like the part of interface work where the design decision and the code are the
        same decision: what a screen reader hears while a reply streams in, when an agent should stop and ask, how a rule in a
        game reads at a glance.
      </p>
      <p>
        By day I&apos;m a frontend software engineer, where UX is the part I take the most pride in and Claude is part of how I
        work every day. I work in React, TypeScript and Next.js on the web, and in Godot for games. I built{" "}
        <Link href="/work/keystone/">Keystone</Link>, the design system this site is made from, and I founded Ritz Studios to
        make <Link href="/work/derby-creek/">Derby Creek</Link>, a game we build without AI. I write down what I expect before I
        test something, so I can tell when I was wrong.
      </p>
      <h2>What I&apos;m looking for</h2>
      <p>Design engineer and frontend roles on teams that build interfaces for AI products.</p>
      <h2>Contact</h2>
      <ul>
        <li>
          Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </li>
        <li>
          GitHub: <a href={SITE.github}>jake-ritz11</a>
        </li>
        <li>
          LinkedIn: <a href={SITE.linkedin}>jakeritz</a>
        </li>
      </ul>
      <p className="muted">Press {"Ctrl K"} (or ⌘ K) anywhere on this site to search it, or to change its theme.</p>
    </div>
  );
}
