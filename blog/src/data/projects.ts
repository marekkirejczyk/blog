// Stats snapshot: 2026-11-28 (GitHub API, npm downloads API, YouTube channel pages).
// Refresh by hand when they drift; the page shows `statsAsOf`.

export const statsAsOf = new Date("2026-11-28");

export type ProjectGroup = "current" | "hobby" | "archive";

export interface ProjectStat {
  value: number | string;
  label: string;
}

export interface Project {
  name: string;
  group: ProjectGroup;
  tagline: string;
  description: string;
  image: string;
  /** Video shown in place of the image; `image` becomes its poster. */
  video?: string;
  url: string;
  links?: { label: string; url: string }[];
  stats: ProjectStat[];
  tags: string[];
  since: string;
}

export const groups: { id: ProjectGroup; title: string; blurb: string }[] = [
  {
    id: "current",
    title: "Current",
    blurb: "What I'm building right now: tools for working with AI agents.",
  },
  {
    id: "hobby",
    title: "Hobby",
    blurb: "Weekend projects: a game, a toy, and a channel for my daughter.",
  },
  {
    id: "archive",
    title: "Archive",
    blurb: "Earlier open source work that still gets used every day.",
  },
];

export const projects: Project[] = [
  {
    name: "skills",
    group: "current",
    tagline: "Agent skills for the whole life of a change",
    description:
      "Ten skills for Claude Code, Codex, Cursor and other agents: refactor tests to a written standard, explain a repo or PR as a narrated video or slide deck, and take a branch from \"it works\" to merged without babysitting it.",
    image: "/images/projects/skills.svg",
    url: "https://github.com/marekkirejczyk/skills",
    stats: [
      { value: 131, label: "GitHub stars" },
      { value: 10, label: "skills" },
    ],
    tags: ["Claude Code", "Agents", "JavaScript"],
    since: "2026",
  },
  {
    name: "1password-browser-mcp",
    group: "current",
    tagline: "A browser MCP server that signs in with 1Password",
    description:
      "Drives your real Chrome or Brave profile, with your cookies and extensions, and fills logins through the 1Password extension or CLI. Secrets never reach the model.",
    image: "/images/projects/1password-browser-mcp.svg",
    url: "https://github.com/marekkirejczyk/1password-browser-mcp",
    stats: [{ value: "MCP", label: "server" }],
    tags: ["MCP", "1Password", "TypeScript"],
    since: "2026",
  },
  {
    name: "Oliwia Learns",
    group: "hobby",
    tagline: "Short Polish lessons for kids in grades 1–3",
    description:
      "A YouTube channel with animated lessons for early school years: telling the time, the alphabet, parts of speech, road signs with Ada and Oskar, seasons and Polish traditions. I created the channel and the first few videos; my wife has been making it since.",
    image: "/images/projects/oliwia-learns.jpg",
    url: "https://www.youtube.com/@oliwia-learns/",
    stats: [
      { value: 2821, label: "views" },
      { value: 26, label: "videos" },
      { value: 14, label: "shorts" },
    ],
    tags: ["YouTube", "Education", "Polish"],
    since: "2026",
  },
  {
    name: "ANИNOMALY",
    group: "hobby",
    tagline: "Time is the only tool you have",
    description:
      "A free first-person puzzle game set in a research facility an hour after its time experiment ruptured. No weapons: six pockets of broken time, each with one rule to turn to your advantage. Made in two days.",
    image: "/images/projects/annnomaly-trailer-poster.jpg",
    video: "https://www.annnomaly.com/media/trailer.mp4",
    url: "https://annnomaly.com/",
    stats: [
      { value: "2 days", label: "to build" },
      { value: 3, label: "platforms" },
    ],
    tags: ["Game", "Godot 4", "macOS", "Windows", "Linux"],
    since: "2026",
  },
  {
    name: "BlockPrint",
    group: "hobby",
    tagline: "Build with bricks in the browser, then print it",
    description:
      "A 3D block builder that runs in the browser: pick a colour, snap bricks onto the grid, undo, erase, save your builds and send them to print.",
    image: "/images/projects/blockprint-rocket.jpg",
    url: "https://3d.zkmarek.com/",
    stats: [{ value: "3D", label: "in the browser" }],
    tags: ["3D", "Web"],
    since: "2026",
  },
  {
    name: "Waffle",
    group: "archive",
    tagline: "Sweeter, simpler, faster smart contract testing",
    description:
      "For years the default library for testing Ethereum smart contracts. Works with ethers.js: chai matchers, contract mocks, fixtures and fast compilation. Still downloaded millions of times a year.",
    image: "/images/projects/waffle-site.jpg",
    url: "https://ethereum-waffle.readthedocs.io/en/latest/",
    links: [{ label: "GitHub", url: "https://github.com/TrueFiEng/Waffle" }],
    stats: [
      { value: 18121821, label: "npm downloads" },
      { value: 111339, label: "GitHub repos use it" },
      { value: 959, label: "GitHub stars" },
    ],
    tags: ["Solidity", "Testing", "TypeScript"],
    since: "2018",
  },
  {
    name: "useDApp",
    group: "archive",
    tagline: "Framework for rapid dapp development",
    description:
      "React hooks for Ethereum dapps: multicall-batched reads, transaction state, wallet connection and testing helpers. Simple, robust, extendable, testable.",
    image: "/images/projects/usedapp-site.jpg",
    // usedapp.io now redirects to an unrelated site, so link GitHub instead.
    url: "https://github.com/TrueFiEng/useDApp",
    stats: [
      { value: 1581, label: "GitHub stars" },
      { value: 1225763, label: "npm downloads" },
      { value: 357, label: "forks" },
    ],
    tags: ["React", "Ethereum", "TypeScript"],
    since: "2020",
  },
  {
    name: "@zkmarek",
    group: "archive",
    tagline: "Cryptography behind Ethereum, animated",
    description:
      "An explainer series that builds intuition from elliptic curves and ECDSA through trusted setups and KZG commitments to blobs, Merkle Patricia tries and Verkle trees.",
    image: "/images/projects/zkmarek-blobs.jpg",
    url: "https://www.youtube.com/@zkmarek",
    stats: [
      { value: 17400, label: "views" },
      { value: "1K+", label: "followers" },
      { value: 12, label: "videos" },
    ],
    tags: ["YouTube", "Cryptography", "Ethereum"],
    since: "2023",
  },
];
