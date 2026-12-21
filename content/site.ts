/** Everything the site says about itself and about each project, in one place. */

export const SITE = {
  name: "Jake Ritz",
  role: "Design engineer",
  email: "jake.ritz11@gmail.com",
  github: "https://github.com/jake-ritz11",
  linkedin: "https://www.linkedin.com/in/jakeritz/",
  /** Jake's own Now paragraphs, as he wrote them; a paragraph may end in a link. */
  now: [
    {
      text: "Getting better at doing. I’ve had plenty of ideas I’ve never acted on, and Derby Creek was my first giant leap. It’s a risk, but I’d rather see it through than spend the rest of my life wondering what if.",
    },
    {
      text: "There’s a feeling you can’t get anywhere else from watching someone use something you built. Whether it’s a game, a website, or an application, I love the idea of making things that become part of someone’s everyday life. I want to keep making games, regardless of how Derby Creek does, and spend more time building things for the web. UX, typography, motion, design, performance. There’s an endless amount to learn, and I’ve barely scratched the surface.",
    },
    {
      text: "Enjoying nostalgic, atmospheric synthwave. A collection of carefully selected tracks inspired by the everlasting thought of drifting through space.",
      link: {
        label: "Listen here",
        href: "https://open.spotify.com/playlist/4S0YjjBnLJ1WVSP5WvWoZT",
      },
    },
  ] as { text: string; link?: { label: string; href: string } }[],
  /** The closing line, from the end of the Medium essay. */
  signoff: "Everything else, I’m still figuring out.",
  signoffYear: "2026",
};

const DOCS = "https://keystone-docs-green.vercel.app";
export const KEYSTONE_REPO = "https://github.com/jake-ritz11/keystone";
export const KEYSTONE_DOCS = DOCS;
export const KEYSTONE_AGENT = "https://keystone-agent-phi.vercel.app";
export const STUDIES_SITE =
  "https://jake-ritz11.github.io/ritz-interface-studies/";
export const STUDIES_REPO =
  "https://github.com/jake-ritz11/ritz-interface-studies";

export const QUESTION_SITE =
  "https://jake-ritz11.github.io/claude-code-multiple-choice/";
export const RELEASE_NOTES_SITE = "https://release-notes-cms-plum.vercel.app";
export const RELEASE_NOTES_REPO =
  "https://github.com/jake-ritz11/release-notes-cms";
export const TRANSCRIPT_SITE =
  "https://jake-ritz11.github.io/fast-long-transcript/";
export const TRANSCRIPT_REPO =
  "https://github.com/jake-ritz11/fast-long-transcript";
export const STREAMING_SITE =
  "https://jake-ritz11.github.io/streaming-markdown/";
export const STREAMING_REPO =
  "https://github.com/jake-ritz11/streaming-markdown";
export const QUESTION_REPO =
  "https://github.com/jake-ritz11/claude-code-multiple-choice";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  /** What it is, in a few words. */
  kind: string;
  when: string;
  /** One sentence: the problem and what I made. */
  summary: string;
  role: string;
  stack: string;
  /** One line a reviewer can take away from the card. */
  result: string;
  status: string;
  links: ProjectLink[];
  /** The pill beside the project page's title; none when there is nothing public to open. */
  visit?: ProjectLink;
  /** Shown under the Highlights filter, the one the home page opens on. */
  highlight: boolean;
  /** Filters this project also appears under, between Highlights and All projects. */
  groups?: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "interface-studies",
    title: "Interface studies",
    kind: "Interactive studies",
    when: "2026",
    summary:
      "Twelve interface studies around one fictional project tracker.",
    role: "Solo: design, engineering, writing",
    stack: "HTML, CSS, JavaScript modules, no build step",
    result:
      "Twelve studies and a working demo workspace, live on GitHub Pages.",
    status: "Live",
    links: [
      { label: "Open the studies", href: `${STUDIES_SITE}#studies` },
      { label: "Source", href: STUDIES_REPO },
    ],
    visit: { label: "Visit site", href: `${STUDIES_SITE}#studies` },
    highlight: true,
    groups: ["Design systems"],
  },
  {
    slug: "question-card",
    title: "Preview enhancement for AskUserQuestion",
    kind: "Design study",
    when: "2026",
    summary:
      "Claude Code's multiple-choice card, redesigned to preview each option.",
    role: "Solo: research, design, prototypes",
    stack: "HTML, CSS, JavaScript, no build step",
    result:
      "Today's desktop and iPhone cards rebuilt from screenshots, beside a redesign in four layouts and both themes.",
    status: "Live",
    links: [
      { label: "Open the demos", href: QUESTION_SITE },
      { label: "Source", href: QUESTION_REPO },
    ],
    visit: { label: "Visit site", href: QUESTION_SITE },
    highlight: true,
    groups: ["AI interfaces"],
  },
  {
    slug: "release-notes-cms",
    title: "Release notes on a CMS",
    kind: "Content site",
    when: "2026",
    summary:
      "Claude Code's public changelog, modeled in Sanity and served by Next.js.",
    role: "Solo: content model, design, engineering",
    stack: "Next.js 16, Sanity, Vercel",
    result:
      "464 releases and 12,475 changes to filter by kind, surface and text, updated within seconds of a publish.",
    status: "Live",
    links: [
      { label: "Open the site", href: RELEASE_NOTES_SITE },
      { label: "Source", href: RELEASE_NOTES_REPO },
    ],
    visit: { label: "Visit site", href: RELEASE_NOTES_SITE },
    highlight: true,
    groups: ["AI interfaces"],
  },
  {
    slug: "fast-long-transcript",
    title: "Agent chat performance",
    kind: "Performance study",
    when: "2026",
    summary:
      "Chat with 10,000 messages and a streaming reply.",
    role: "Solo: engineering, benchmarking, writing",
    stack: "React 19, TypeScript, Vite, TanStack Virtual, Playwright",
    result:
      "Typing lag from 1,528 to 48 ms at a 4× CPU slowdown, and Ctrl+F still finds every message.",
    status: "Live",
    links: [
      { label: "Open the demo", href: TRANSCRIPT_SITE },
      { label: "Source", href: TRANSCRIPT_REPO },
    ],
    visit: { label: "Visit site", href: TRANSCRIPT_SITE },
    highlight: true,
    groups: ["AI interfaces"],
  },
  {
    slug: "streaming-markdown",
    title: "Streaming markdown",
    kind: "Rendering study",
    when: "2026",
    summary:
      "Markdown that holds still while a chat reply streams.",
    role: "Solo: engineering, testing, writing",
    stack: "React 19, TypeScript, Vite, marked, Playwright",
    result:
      "Raw syntax showed in 59 of 397 chunks before and none after, and text you select stays selected.",
    status: "Live",
    links: [
      { label: "Open the demo", href: STREAMING_SITE },
      { label: "Source", href: STREAMING_REPO },
    ],
    visit: { label: "Visit site", href: STREAMING_SITE },
    highlight: false,
    groups: ["AI interfaces"],
  },
  {
    slug: "keystone",
    title: "Keystone",
    kind: "Design system",
    when: "2026",
    summary:
      "React design system on native dialog, popover and anchor positioning.",
    role: "Solo: design, engineering, tests, writing",
    stack: "React 19, TypeScript, CSS modules, Playwright, NVDA in CI, MCP",
    result:
      "24 components, 425 browser tests in two engines, and a real screen reader running on every push.",
    status: "Built",
    links: [
      { label: "Docs site", href: DOCS },
      { label: "Source", href: KEYSTONE_REPO },
    ],
    visit: { label: "Visit site", href: DOCS },
    highlight: false,
    groups: ["Design systems"],
  },
  {
    slug: "agent-interface",
    title: "Agent interface",
    kind: "Research app",
    when: "2026",
    summary:
      "Coding-agent app where planning, visibility and approval are settings.",
    role: "Solo: design, engineering, study plan",
    stack: "Next.js 16, Keystone, Claude API, a pure-TypeScript agent core",
    result:
      "Live and replay modes run on one state model, and the study's consent and logging are built.",
    status: "Deployed; study designed, not yet run",
    links: [
      { label: "Try it", href: KEYSTONE_AGENT },
      { label: "Source", href: `${KEYSTONE_REPO}/tree/main/apps/agent` },
    ],
    visit: { label: "Visit site", href: KEYSTONE_AGENT },
    highlight: false,
    groups: ["AI interfaces"],
  },
  {
    slug: "card-collection-app",
    title: "Card collection app",
    kind: "iPhone app",
    when: "2026",
    summary:
      "iPhone card collection tracker with the whole catalog on device.",
    role: "Solo: research, product, design; built with Claude Code",
    stack: "Expo, React Native, SQLite, Cloudflare Workers",
    result:
      "A 37,769-card catalog on the phone, prices checked across four vendors, and 719 tests.",
    status: "In development; private repo",
    links: [],
    highlight: false,
    groups: ["Personal"],
  },
  {
    slug: "derby-creek",
    title: "Derby Creek",
    kind: "Game",
    when: "2024 to now",
    summary: "Cozy pixel-art fly-fishing roguelike.",
    role: "Founder; game designer and programmer",
    stack: "Godot, GDScript",
    result: "18,000 Steam wishlists ahead of a planned late-2027 release.",
    status: "In development; release planned for late 2027",
    links: [
      {
        label: "Steam",
        href: "https://store.steampowered.com/app/4007000/Derby_Creek/",
      },
      { label: "Website", href: "https://www.derbycreekgame.com" },
    ],
    visit: {
      label: "View on Steam",
      href: "https://store.steampowered.com/app/4007000/Derby_Creek/",
    },
    highlight: false,
    groups: ["Personal"],
  },
];

export interface WritingLink {
  title: string;
  summary: string;
  href: string;
  /** Month and year it went up: Medium's date for the essay, the first commit for the docs pages. */
  date: string;
}

/** Write-ups, newest first: the question card study on this site, the Keystone case study on its docs site, one essay on Medium. */
export const WRITING: WritingLink[] = [
  {
    title: "Preview enhancement for AskUserQuestion",
    summary: "Why a text preview can't show a color, a chart or an animation.",
    href: "/work/question-card/",
    date: "Dec 2026",
  },
  {
    title: "Case study: an interface for working with a coding agent",
    summary: "How Keystone went from a design system to an agent interface.",
    href: `${DOCS}/writing/case-study`,
    date: "Oct 2026",
  },
  {
    title: "Why I banned AI from my game studio",
    summary: "Claude at my day job, no AI at my studio.",
    href: "https://medium.com/@jake.ritz11/why-i-banned-ai-from-my-game-studio-962daddecd8d",
    date: "Mar 2026",
  },
];

export const projectBySlug = (slug: string): Project | undefined =>
  PROJECTS.find((p) => p.slug === slug);
