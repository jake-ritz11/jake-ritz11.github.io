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
      "A React design system built on the browser platform, with an MCP server that lets Claude read the system and audit its own work against it.",
    role: "Solo: design, engineering, tests, writing",
    stack: "React 19, TypeScript, CSS modules, Playwright, NVDA in CI, MCP",
    result: "24 components, 425 browser tests in two engines, and a screen reader that runs on every push.",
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
      "A web app for working with a coding agent, where each open design question (planning, visibility, approval) is a setting people can switch.",
    role: "Solo: design, engineering, study plan",
    stack: "Next.js 16, Keystone, Claude API, a pure-TypeScript agent core",
    result: "Live and replay modes on one state model; the study's consent and logging are built.",
    status: "Deployed; study recruiting",
    links: [
      { label: "Try it", href: KEYSTONE_AGENT },
      { label: "Source", href: `${KEYSTONE_REPO}/tree/main/apps/agent` },
    ],
  },
  {
    slug: "derby-creek",
    title: "Derby Creek",
    kind: "Game",
    when: "2025 to now",
    summary:
      "A 2D pixel-art roguelike fishing game about building a tackle box over a twelve-day run, made with a small team at my studio.",
    role: "Founder of Ritz Studios; most commits on the team",
    stack: "Godot 4.7, GDScript, Aseprite, Google Sheets data pipeline",
    result: "Steam page and Kickstarter live; gameplay, UI and the team's build tooling.",
    status: "In development",
    links: [
      { label: "Steam", href: "https://store.steampowered.com/app/4007000/Derby_Creek/" },
      { label: "Website", href: "https://www.derbycreekgame.com" },
    ],
  },
  {
    slug: "card-collection-app",
    title: "Card collection app",
    kind: "Mobile app",
    when: "2026",
    summary:
      "A collection tracker for trading-card collectors, designed from what collectors complain about in the apps they use now.",
    role: "Solo: research, product, engineering",
    stack: "Expo, React Native, SQLite, Cloudflare Workers",
    result: "Research ranked 20 fixes into an MVP; six build stages written in code, not yet run on a device.",
    status: "In development; private repo",
    links: [],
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
    title: "Blend or Bold",
    description: "A daily web game prototype: six prompts a day, blend in with the crowd or bet on a rare answer.",
    when: "2026",
  },
  {
    title: "claude-blueprint",
    description: "A research, plan, execute workflow for Claude Code, as one command.",
    when: "2026",
    href: "https://github.com/jake-ritz11/claude-blueprint",
  },
  {
    title: "RetroScape",
    description: "A seven-day game jam entry made by a two-person team, with over 2,000 playtests on itch.io.",
    when: "2022",
    href: "https://jelli-studios.itch.io/retroscape",
  },
  {
    title: "Crypto Slots",
    description: "An on-chain slot machine with an ERC-20 play token and a React front end.",
    when: "2022",
    href: "https://github.com/jake-ritz11/Crypto-slots",
  },
];

export interface WritingLink {
  title: string;
  summary: string;
  href: string;
}

/** Write-ups that live on the Keystone docs site. */
export const WRITING: WritingLink[] = [
  {
    title: "Streaming and screen readers",
    summary: "What a screen reader should say while a response streams in, and what NVDA was measured saying.",
    href: `${DOCS}/writing/streaming`,
  },
  {
    title: "Does the MCP server help?",
    summary: "An eval of the same UI tasks with and without the MCP tools, with expectations written before the first run.",
    href: `${DOCS}/writing/evals`,
  },
  {
    title: "Decisions",
    summary: "Why Keystone is built on the platform, what broke, and what the tests do and don't prove.",
    href: `${DOCS}/writing/decisions`,
  },
  {
    title: "Interaction variants",
    summary: "The three open questions the agent study compares, and what I expect before anyone has tested them.",
    href: `${DOCS}/writing/variants`,
  },
  {
    title: "How Keystone compares",
    summary: "Against five component libraries, six design systems and three agent UI kits.",
    href: `${DOCS}/writing/comparison`,
  },
];

export const projectBySlug = (slug: string): Project | undefined => PROJECTS.find((p) => p.slug === slug);
