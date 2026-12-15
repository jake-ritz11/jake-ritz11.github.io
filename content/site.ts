/** Everything the site says about itself and about each project, in one place. */

export const SITE = {
  name: "Jake Ritz",
  role: "Design engineer",
  email: "jake.ritz11@gmail.com",
  github: "https://github.com/jake-ritz11",
  linkedin: "https://www.linkedin.com/in/jakeritz/",
  source: "https://github.com/jake-ritz11/jake-ritz11.github.io",
};

const DOCS = "https://keystone-docs-green.vercel.app";
export const KEYSTONE_REPO = "https://github.com/jake-ritz11/keystone";
export const KEYSTONE_DOCS = DOCS;
export const KEYSTONE_AGENT = "https://keystone-agent-phi.vercel.app";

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
}

export const PROJECTS: Project[] = [
  {
    slug: "keystone",
    title: "Keystone",
    kind: "Design system",
    when: "2026",
    summary:
      "A React design system built on what the browser already does, with an MCP server so Claude can read the system and check its own work against it.",
    role: "Solo: design, engineering, tests, writing",
    stack: "React 19, TypeScript, CSS modules, Playwright, NVDA in CI, MCP",
    result: "24 components, 425 browser tests in two engines, and a real screen reader running on every push.",
    status: "Built; npm publishing next",
    links: [
      { label: "Docs site", href: DOCS },
      { label: "Source", href: KEYSTONE_REPO },
    ],
  },
  {
    slug: "agent-interface",
    title: "Agent interface",
    kind: "Research app",
    when: "2026",
    summary:
      "A web app for working with a coding agent. The three questions nobody has settled yet (planning, visibility, approval) are settings you can flip.",
    role: "Solo: design, engineering, study plan",
    stack: "Next.js 16, Keystone, Claude API, a pure-TypeScript agent core",
    result: "Live and replay modes run on one state model, and the study's consent and logging are built.",
    status: "Deployed; study recruiting",
    links: [
      { label: "Try it", href: KEYSTONE_AGENT },
      { label: "Source", href: `${KEYSTONE_REPO}/tree/main/apps/agent` },
    ],
  },
  {
    slug: "card-collection-app",
    title: "Card collection app",
    kind: "iPhone app",
    when: "2026",
    summary:
      "A collection tracker for trading-card collectors, built around what collectors complain about in the apps they already use.",
    role: "Solo: research, product, design; built with Claude Code",
    stack: "Expo, React Native, SQLite, Cloudflare Workers",
    result: "A 37,769-card catalogue on the phone, prices checked across four vendors, and 719 tests.",
    status: "In development; private repo",
    links: [],
  },
  {
    slug: "derby-creek",
    title: "Derby Creek",
    kind: "Game",
    when: "2024 to now",
    summary:
      "A cozy pixel-art roguelike about fly fishing. Ritz Studios, the remote team of twelve I founded, is making it with no AI.",
    role: "Founder; game designer and programmer",
    stack: "Godot, GDScript",
    result: "18,000 Steam wishlists ahead of a planned late-2027 release.",
    status: "In development; release planned for late 2027",
    links: [
      { label: "Steam", href: "https://store.steampowered.com/app/4007000/Derby_Creek/" },
      { label: "Website", href: "https://www.derbycreekgame.com" },
    ],
  },
];

export interface OtherWork {
  title: string;
  description: string;
  when: string;
  href?: string;
}

export const OTHER_WORK: OtherWork[] = [
  {
    title: "RetroScape",
    description: "A game jam entry two of us made in seven days. It got over 2,000 playtests on itch.io.",
    when: "2022",
    href: "https://jelli-studios.itch.io/retroscape",
  },
  {
    title: "Crypto Slots",
    description: "A slot machine that runs on-chain, with its own ERC-20 token to play with and a React front end.",
    when: "2022",
    href: "https://github.com/jake-ritz11/Crypto-slots",
  },
];

export interface WritingLink {
  title: string;
  summary: string;
  href: string;
}

/** Write-ups: one essay on Medium, the rest on the Keystone docs site. */
export const WRITING: WritingLink[] = [
  {
    title: "Why I banned AI from my game studio",
    summary: "I use Claude every day at my day job. On Derby Creek it's banned. Why both of those make sense to me.",
    href: "https://medium.com/@jake.ritz11/why-i-banned-ai-from-my-game-studio-962daddecd8d",
  },
  {
    title: "Streaming and screen readers",
    summary: "What a screen reader should say while a reply streams in, and what NVDA said when I measured it.",
    href: `${DOCS}/writing/streaming`,
  },
  {
    title: "Does the MCP server help?",
    summary: "The same UI tasks with and without the MCP tools, with what I expected written down before the first run.",
    href: `${DOCS}/writing/evals`,
  },
  {
    title: "Decisions",
    summary: "Why I built Keystone on the platform, what broke along the way, and what the tests do and don't prove.",
    href: `${DOCS}/writing/decisions`,
  },
  {
    title: "Interaction variants",
    summary: "The three open questions the agent study compares, and what I expect before anyone has tried them.",
    href: `${DOCS}/writing/variants`,
  },
  {
    title: "How Keystone compares",
    summary: "How Keystone stacks up against five component libraries, six design systems and three agent UI kits.",
    href: `${DOCS}/writing/comparison`,
  },
];

export const projectBySlug = (slug: string): Project | undefined => PROJECTS.find((p) => p.slug === slug);
