/** Everything the site says about itself and about each project, in one place. */

export const SITE = {
  name: "Jake Ritz",
  role: "Design engineer",
  email: "jake.ritz11@gmail.com",
  github: "https://github.com/jake-ritz11",
  linkedin: "https://www.linkedin.com/in/jakeritz/",
  source: "https://github.com/jake-ritz11/jake-ritz11.github.io",
  /** What I'm working on now, a line each. Drafted from the Medium essay; Jake's to reword. */
  now: [
    "Designing and programming Derby Creek, with late 2027 on the calendar.",
    "Building frontends by day. UX is still the part I take the most pride in.",
    "Getting the agent interface study to its first participants.",
  ],
  /** The closing line, from the end of the Medium essay. */
  signoff: "Everything else I'm still figuring out.",
  signoffYear: "2026",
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
    summary: "React design system on native dialog, popover and anchor positioning.",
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
    summary: "Coding-agent app where planning, visibility and approval are settings.",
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
    summary: "iPhone card collection tracker with the whole catalogue on device.",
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
    summary: "Cozy pixel-art fly-fishing roguelike.",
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
    description: "Seven-day game jam entry with 2,000+ plays on itch.io.",
    when: "2022",
    href: "https://jelli-studios.itch.io/retroscape",
  },
  {
    title: "Crypto Slots",
    description: "On-chain slot machine with an ERC-20 token and a React front end.",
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
    summary: "Claude at my day job, no AI at my studio.",
    href: "https://medium.com/@jake.ritz11/why-i-banned-ai-from-my-game-studio-962daddecd8d",
  },
  {
    title: "Streaming and screen readers",
    summary: "What NVDA says while a reply streams in.",
    href: `${DOCS}/writing/streaming`,
  },
  {
    title: "Does the MCP server help?",
    summary: "Same UI tasks, with and without the MCP tools.",
    href: `${DOCS}/writing/evals`,
  },
  {
    title: "Decisions",
    summary: "Why Keystone is built on the platform, and what broke.",
    href: `${DOCS}/writing/decisions`,
  },
  {
    title: "Interaction variants",
    summary: "Three open questions the agent study tests.",
    href: `${DOCS}/writing/variants`,
  },
  {
    title: "How Keystone compares",
    summary: "Keystone next to five libraries, six design systems and three agent kits.",
    href: `${DOCS}/writing/comparison`,
  },
];

export const projectBySlug = (slug: string): Project | undefined => PROJECTS.find((p) => p.slug === slug);
