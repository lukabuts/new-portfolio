export type ProjectCategory = "AI & Cloud" | "Full-Stack" | "Frontend";

export interface Project {
  title: string;
  role: string;
  problem?: string;
  description: string;
  skills: string[];
  categories: ProjectCategory[];
  featured?: boolean;
  status?: "In progress";
  privateNote?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    title: "AI Chatbot Platform",
    role: "Cloud & AI Engineer, Geosoft",
    problem:
      "Every new bot needed an engineer who knew GCP, which slowed setup and kept clients from managing their own bots.",
    description:
      "Admin panel plus per-bot client dashboards on Google Cloud. Staff write bot instructions, attach files, text, Google Docs, and MCP servers, and run bots on Cloud Run with Gemini. Each bot gets its own dashboard with CDN website embed, Telegram, Viber, Messenger, and Instagram channels, team-based conversation handling, Google Calendar booking, and visitor contact capture.",
    skills: [
      "GCP",
      "Cloud Run",
      "Vertex AI / Gemini",
      "MCP",
      "Telegram",
      "Viber",
      "Meta Messenger API",
    ],
    categories: ["AI & Cloud", "Full-Stack"],
    featured: true,
    privateNote: "Private, built for Geosoft clients",
  },
  {
    title: "Natural-language data assistant",
    role: "Cloud & AI Engineer, Geosoft",
    // TODO(Luka): confirm problem phrasing; derived from experience entry.
    problem: "Business teams needed a way to query production databases without writing SQL.",
    description:
      "Gemini Enterprise agent connected to production MySQL databases so business teams can ask questions about their data in natural language.",
    skills: ["Gemini Enterprise", "MySQL"],
    categories: ["AI & Cloud"],
    featured: true,
    privateNote: "Private, built for Geosoft",
  },
  {
    title: "Tugonn Community",
    role: "Full Stack Developer, freelance",
    // TODO(Luka): confirm live URL from previous site.
    problem: "Tugonn needed a social platform for communities, posts, events, and messaging.",
    description:
      "Building the Next.js frontend and NestJS API on PostgreSQL for a social platform with communities, posts, events, and messaging in a distributed team.",
    skills: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
    categories: ["Full-Stack"],
    featured: true,
    status: "In progress",
    liveDemoUrl: "https://tug-onn-students-front-end-v2.vercel.app/",
  },
  {
    title: "MetaScan",
    role: "Full Stack Developer",
    problem: "Track Ethereum wallet balances and transactions across multiple chains in one interface.",
    description:
      "Ethereum wallet explorer with MetaMask login, ERC-20 token balances, and paginated transaction history with live price data and caching across Ethereum, Polygon, and BNB.",
    skills: ["React", "TypeScript", "Fastify", "ethers.js", "Node.js"],
    categories: ["Full-Stack"],
    featured: true,
    liveDemoUrl: "https://wallet-explorer.vercel.app/",
    // TODO(Luka): frontend repo also exists at https://github.com/lukabuts/wallet-explorer-front.
    githubUrl: "https://github.com/lukabuts/wallet-explorer-back",
  },
  {
    title: "Task Manager App",
    role: "Full Stack Developer",
    problem: "Manage tasks in Georgian and English on self-hosted infrastructure.",
    description:
      "Multilingual task manager with profile images and dark mode, self-hosted on a Raspberry Pi behind Nginx and Cloudflare Tunnels.",
    skills: ["Laravel", "Inertia.js", "React", "PHP", "MySQL", "Nginx", "Cloudflare Tunnels"],
    categories: ["Full-Stack"],
    liveDemoUrl: "https://task-manager.lukabuts.site",
    githubUrl: "https://github.com/lukabuts/task-manager",
  },
  {
    title: "Minecraft Villager Trade Tracker",
    role: "Frontend Developer",
    // TODO(Luka): restored from repo git history. Confirm title and live URL.
    problem: "Keep track of villager trades in Minecraft.",
    description:
      "Minecraft villager trade tracker with a UI styled after the game. Used by 100+ active users.",
    skills: ["TypeScript", "HTML", "CSS", "LocalStorage"],
    categories: ["Frontend"],
    liveDemoUrl: "https://villager-trader.vercel.app",
    githubUrl: "https://github.com/lukabuts/advanced-villager-trader-front",
  },
  {
    title: "Product Store",
    role: "Full Stack Developer",
    // TODO(Luka): e-commerce platform from repo. Backend repo also exists at https://github.com/lukabuts/scandiweb-test-task-backend.
    problem: "Online storefront with a custom GraphQL backend.",
    description:
      "E-commerce storefront with category browsing, product details, cart, and order placement, backed by a custom PHP GraphQL API on MySQL self-hosted on a Raspberry Pi via Cloudflare Tunnels.",
    skills: ["React", "TypeScript", "Tailwind CSS", "GraphQL", "PHP", "MySQL", "Cloudflare Tunnels"],
    categories: ["Full-Stack"],
    liveDemoUrl: "https://scandiweb-test-luka.vercel.app/",
    githubUrl: "https://github.com/lukabuts/scandiweb-test-task-frontend",
  },
  // TODO(Luka): Email Meter and SnowDay Class were not found in this repo, its git history, or lukabuts.site.
  // Add them here once you provide their descriptions, stacks, and links.
  {
    title: "Real Estate Manager",
    role: "Frontend Developer",
    description:
      "Listings platform for adding, filtering, and inspecting properties, with form validation and infinite scroll backed by a REST API.",
    skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "REST"],
    categories: ["Frontend"],
    liveDemoUrl: "https://redberry2-project-luka-butskhrikidze.vercel.app/",
    githubUrl: "https://github.com/lukabuts/redberry2",
  },
  {
    title: "Galaxy Chronicles",
    role: "Frontend Developer",
    description:
      "Star Wars explorer for characters, films, starships, species, and planets fetched from SWAPI with React Query and React Router.",
    skills: ["React", "TypeScript", "Tailwind CSS", "React Query"],
    categories: ["Frontend"],
    liveDemoUrl: "https://devs-data-junior-frontend-recruitment.vercel.app/",
    githubUrl: "https://github.com/lukabuts/DevsData-JuniorFrontend-Recruitment",
  },
  {
    title: "Jobly",
    role: "Frontend Developer",
    description:
      "Job search interface that loads live listings from an API for browsing and applying.",
    skills: ["React", "TypeScript", "Tailwind CSS", "REST"],
    categories: ["Frontend"],
    liveDemoUrl: "https://job-search-code-with-luka.vercel.app/",
    githubUrl: "https://github.com/lukabuts/JobSearch",
  },
  {
    title: "Blog Manager",
    role: "Frontend Developer",
    description:
      "Frontend for writing and scheduling posts with category filtering, built to connect to a REST backend.",
    skills: ["React", "TypeScript", "Tailwind CSS", "REST"],
    categories: ["Frontend"],
    liveDemoUrl: "https://redberry-luka-butskhrikidze.vercel.app/",
    githubUrl: "https://github.com/lukabuts/Redberry",
  },
  {
    title: "Dictionary",
    role: "Frontend Developer",
    description:
      "Dictionary app for looking up words, playing pronunciations, and reading definitions, synonyms, and example sentences via a public API.",
    skills: ["JavaScript", "HTML", "CSS", "REST"],
    categories: ["Frontend"],
    liveDemoUrl: "https://lukabuts.github.io/dictionary/",
    githubUrl: "https://github.com/lukabuts/dictionary",
  },
  {
    title: "E-Learning Platform",
    role: "Frontend Developer",
    // TODO(Luka): removed unmeasured load-time claim from previous copy. Confirm description.
    description:
      "Refactored and debugged an existing frontend codebase for an e-learning site.",
    skills: ["JavaScript", "HTML", "SCSS"],
    categories: ["Frontend"],
    liveDemoUrl: "https://edu.sandrosbooks.com/",
    githubUrl: "https://github.com/Mind1a/saganmanatlebloResursebi",
  },
];

export const categories: ProjectCategory[] = [
  "AI & Cloud",
  "Full-Stack",
  "Frontend",
];
