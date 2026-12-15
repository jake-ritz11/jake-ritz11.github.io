import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="page prose about">
      <h1>About</h1>
      <p className="intro__lede">
        I&apos;m Jake Ritz, a design engineer. The part of this work I care about most is where the design call and the code are
        the same call: what a screen reader hears while a reply streams in, when an agent should stop and ask, how a rule in a
        game reads at a glance.
      </p>
      <p>
        By day I&apos;m a frontend software engineer. I&apos;ve always liked seeing my results, and UX is where I take the most
        pride. Claude is part of how I work every day there. It takes a lot of the monotonous stuff off my plate, so I get more
        time for what the user sees. I work in React, TypeScript and Next.js on the web, and in Godot for games.
      </p>
      <p>
        I built <Link href="/work/keystone/">Keystone</Link>, the design system this site is made from. I also founded Ritz
        Studios to make <Link href="/work/derby-creek/">Derby Creek</Link>, and that one we build without AI. Whatever
        I&apos;m working on, I write down what I expect before I test it, so I can tell when I was wrong.
      </p>
      <h2>What I&apos;m looking for</h2>
      <p>Design engineer and frontend roles on teams building interfaces for AI products. That&apos;s where my day job and my side projects meet.</p>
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
