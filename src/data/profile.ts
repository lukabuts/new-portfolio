// Single source of truth for every piece of copy on the site.
// Components, pages, the resume, llms.txt, JSON-LD, and the OG image read from here.
//
// Writing rules: plain, specific sentences. No dashes as punctuation, no emojis,
// no invented facts or numbers. TODO comments in this file are for Luka only and
// must never be rendered.

export const person = {
  name: "Luka Butskhrikidze",
  firstName: "Luka",
  role: "Cloud & AI Engineer and Full Stack Developer",
  shortRole: "Cloud & AI Engineer",
  location: "Tbilisi, Georgia",
  email: "butskhrikidzeluka0@gmail.com",
  url: "https://lukabuts.site",
  linkedin: "https://linkedin.com/in/luka-butskhrikidze",
  linkedinLabel: "linkedin.com/in/luka-butskhrikidze",
  github: "https://github.com/lukabuts",
  githubLabel: "github.com/lukabuts",
  // Phone number is intentionally not stored here. It must not appear in HTML.
  resumePdf: "/luka_butskhrikidze_resume.pdf",
  resumeDownloadName: "Luka Butskhrikidze Resume.pdf",
};

export const summary =
  "Cloud & AI Engineer building production chatbots and agents on Google Cloud with Gemini Enterprise, and full-stack web apps with Next.js and NestJS. I use Codex and Claude Code every day.";

export const metaDescription =
  "Luka Butskhrikidze, Cloud & AI Engineer in Tbilisi. Builds production chatbots and agents on Google Cloud with Gemini Enterprise, and full-stack web apps with Next.js and NestJS.";

export const about = [
  "I'm based in Tbilisi. At Geosoft I build chatbots and agents on Google Cloud, and as a freelancer I work on the frontend and API of a social platform for Tugonn Schweiz.",
  "Before that I built client frontends at UniLab and mentored interns. I learned mostly through personal projects, and I still self-host several of them on a Raspberry Pi at home.",
];

// ---------------------------------------------------------------------------
// Navigation and section labels
// ---------------------------------------------------------------------------

export const sections = {
  work: { id: "work", nav: "Work", title: "Selected work" },
  ai: { id: "ai-tools", nav: "AI tools", title: "How I work with AI tools" },
  experience: { id: "experience", nav: "Experience", title: "Experience" },
  more: { id: "more-projects", nav: "Projects", title: "More projects" },
  skills: { id: "skills", nav: "Skills", title: "Skills" },
  certification: { id: "certification", nav: "Certification", title: "Certification" },
  about: { id: "about", nav: "About", title: "About" },
  contact: { id: "contact", nav: "Contact", title: "Contact" },
} as const;

export const nav = [
  sections.work,
  sections.ai,
  sections.experience,
  sections.skills,
  sections.contact,
];

export const ui = {
  skipLink: "Skip to content",
  heroPrimaryCta: "Contact me",
  heroSecondaryCta: "See projects",
  resumeLink: "Resume",
  resumePdfLink: "Download PDF",
  themeToggle: "Switch color theme",
  menu: "Menu",
  now: "Now",
  privateLabel: "Private",
  inProgressLabel: "In progress",
  liveLabel: "Live site",
  sourceLabel: "Source code",
  problemLabel: "Problem",
  builtLabel: "What I built",
  stackLabel: "Stack",
  roleLabel: "Role",
  present: "Present",
  infrastructureTitle: "Self-hosted infrastructure",
  languagesLabel: "Languages",
  issuedLabel: "Issued",
  expiresLabel: "Expires",
  credentialIdLabel: "Credential ID",
  verifyLabel: "Verify credential",
  contactIntro:
    "Use the form or write to me directly. The form opens your email app with the message filled in.",
  contactEmailLabel: "Email",
  contactLinkedinLabel: "LinkedIn",
  contactGithubLabel: "GitHub",
  formName: "Name",
  formEmail: "Email",
  formSubject: "Subject",
  formSubjectHint: "Optional",
  formMessage: "Message",
  formSubmit: "Send message",
  formNote: "Opens your email app with this message filled in.",
  footerNote: "Built with Astro and Tailwind CSS.",
  notFoundTitle: "Page not found",
  notFoundText: "This page does not exist or has moved.",
  notFoundLink: "Go to the home page",
  resumeTitle: "Resume",
  resumeIntro: "Plain text version of my resume. The PDF has the same content.",
  resumeSummary: "Summary",
  resumeExperience: "Experience",
  resumeProjects: "Projects",
  resumeSkills: "Skills",
  resumeCertifications: "Certifications",
  resumeLanguages: "Languages",
  backHome: "Back to the home page",
};

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

export interface ExperienceEntry {
  role: string;
  company: string;
  type?: string;
  location?: string;
  /** ISO year-month, e.g. "2026-06" */
  start: string;
  /** ISO year-month, or undefined for present */
  end?: string;
  highlights: string[];
  stack: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "Cloud & AI Engineer",
    company: "Geosoft",
    type: "Full-time",
    start: "2026-06",
    highlights: [
      "Built a chatbot management platform on Google Cloud so non-technical staff can create and manage chatbots without an engineer for each new bot.",
      "Staff write bot instructions and add files, text, or Google Docs as knowledge. Bots run on Cloud Run using Gemini, and MCP servers can be attached.",
      "Gave each bot its own dashboard with a website embed via CDN, Telegram, Viber, Messenger, and Instagram connections, and team-based conversation handling.",
      "Added Google Calendar booking and visitor contact capture for client websites.",
      "Built a Gemini Enterprise agent connected to production MySQL databases, so business teams can ask questions about their data in natural language.",
      "Automated a company-wide 2FA compliance workflow that finds unprotected accounts and sends employees guided activation reminders.",
      "Worked across the backend, the cloud setup, and the user-facing interface.",
    ],
    stack: ["GCP", "Cloud Run", "Vertex AI / Gemini", "Gemini Enterprise", "MCP", "MySQL"],
  },
  {
    role: "Full Stack Developer",
    company: "Tugonn Schweiz",
    type: "Freelance, part-time",
    location: "Remote (Switzerland)",
    start: "2026-06",
    highlights: [
      "Building the Next.js frontend and the NestJS API on PostgreSQL for a social platform with communities, posts, events, and messaging.",
      "Work in a distributed team through async communication and code review.",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
  },
  {
    role: "Full Stack Developer",
    company: "Personal Projects",
    start: "2025-11",
    end: "2026-05",
    highlights: [
      "Built full-stack apps with React, Next.js, Node.js, PHP, and Laravel.",
      "Self-hosted them on a home Linux server through Cloudflare Tunnels.",
    ],
    stack: ["React", "Next.js", "Node.js", "PHP", "Laravel"],
  },
  {
    role: "Frontend Developer & Lector",
    company: "UniLab",
    start: "2024-11",
    end: "2025-10",
    highlights: [
      "Delivered 14+ projects for about 10 clients in a 5-person team using React, TypeScript, SCSS, and Tailwind CSS.",
      "Gathered requirements directly with clients.",
      "Mentored 3 frontend interns.",
    ],
    stack: ["React", "TypeScript", "SCSS", "Tailwind CSS"],
  },
];

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export interface ProjectLink {
  live?: string;
  source?: string;
}

export interface FeaturedProject {
  title: string;
  /** One line: the problem the project addresses. */
  problem: string;
  /** What I built, as list items. */
  built: string[];
  stack: string[];
  role: string;
  status?: "in-progress";
  /** Shown instead of links for client work that cannot be shared. */
  privateNote?: string;
  links?: ProjectLink;
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: "AI Chatbot Platform",
    problem:
      "Every new bot needed an engineer who knew GCP. That slowed setup and kept clients from managing their own bots.",
    built: [
      "Admin panel where staff write bot instructions and add files, text, or Google Docs as knowledge.",
      "Bots run on Cloud Run with Gemini. MCP servers can be attached per bot.",
      "Per-bot client dashboard: website embed via CDN, Telegram, Viber, Messenger, and Instagram, and team-based conversations.",
      "Google Calendar booking and visitor contact capture for client websites.",
    ],
    stack: ["GCP", "Cloud Run", "Vertex AI / Gemini", "MCP"],
    role: "Cloud & AI Engineer at Geosoft",
    privateNote: "Private, built for Geosoft clients",
  },
  {
    title: "Natural-language data assistant",
    // TODO(Luka): confirm this problem line. It restates the experience bullet; no extra facts added.
    problem: "Business teams wanted to ask questions about production data in plain language.",
    built: [
      "Gemini Enterprise agent connected to production MySQL databases.",
      "Business teams ask questions about their data in natural language.",
    ],
    stack: ["Gemini Enterprise", "MySQL"],
    role: "Cloud & AI Engineer at Geosoft",
    privateNote: "Private, internal to Geosoft",
  },
  {
    title: "Tugonn Community",
    // TODO(Luka): confirm the problem line and the live URL (taken from the previous site).
    problem: "Tugonn needed one social platform for its community with communities, posts, events, and messaging.",
    built: [
      "Next.js frontend for communities, posts, events, and messaging.",
      "NestJS API on PostgreSQL.",
      "Work in a distributed team with async communication and code review.",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
    role: "Full Stack Developer, freelance",
    status: "in-progress",
    links: { live: "https://tug-onn-students-front-end-v2.vercel.app/" },
  },
  {
    title: "MetaScan",
    problem: "See one Ethereum wallet's balances and transactions across Ethereum, Polygon, and BNB in one place.",
    built: [
      "MetaMask login and ERC-20 token balances.",
      "Paginated transaction history with live price data and caching.",
      "Fastify API with ethers.js.",
    ],
    stack: ["React", "TypeScript", "Fastify", "ethers.js"],
    role: "Full Stack Developer, personal project",
    // TODO(Luka): source points to the backend repo. A frontend repo also exists at
    // https://github.com/lukabuts/wallet-explorer-front. Decide if it should be linked.
    links: {
      live: "https://wallet-explorer.vercel.app/",
      source: "https://github.com/lukabuts/wallet-explorer-back",
    },
  },
];

export interface MoreProject {
  title: string;
  description: string;
  stack: string[];
  links?: ProjectLink;
  /** Hidden entries are kept for reference and are not rendered. */
  hidden?: boolean;
  /** Also listed on the resume page and PDF. */
  onResume?: boolean;
}

export const moreProjects: MoreProject[] = [
  {
    title: "Task Manager App",
    onResume: true,
    description:
      "Multilingual task manager (Georgian and English) with dark mode and profile images. Self-hosted on a Raspberry Pi behind Nginx and a Cloudflare Tunnel.",
    stack: ["Laravel", "Inertia.js", "React", "MySQL"],
    links: {
      live: "https://task-manager.lukabuts.site",
      source: "https://github.com/lukabuts/task-manager",
    },
  },
  {
    title: "Minecraft Villager Trade Tracker",
    onResume: true,
    // TODO(Luka): restored from git history of this repo. Confirm the title and that it is still live.
    description: "Tracks Minecraft villager trades, with a UI styled after the game. Used by 100+ active users.",
    stack: ["TypeScript", "HTML", "CSS", "LocalStorage"],
    links: {
      live: "https://villager-trader.vercel.app",
      source: "https://github.com/lukabuts/advanced-villager-trader-front",
    },
  },
  {
    title: "Product Store",
    onResume: true,
    // TODO(Luka): this is the e-commerce platform from the resume. Confirm, and add the backend repo
    // (https://github.com/lukabuts/scandiweb-test-task-backend exists) if it should be linked.
    description:
      "E-commerce storefront with categories, product pages, a cart, and order placement. Custom PHP GraphQL API on MySQL, self-hosted on a Raspberry Pi through a Cloudflare Tunnel.",
    stack: ["React", "TypeScript", "GraphQL", "PHP", "MySQL"],
    links: {
      live: "https://scandiweb-test-luka.vercel.app/",
      source: "https://github.com/lukabuts/scandiweb-test-task-frontend",
    },
  },
  {
    title: "Email Meter",
    // TODO(Luka): not found in this repo, its git history, or the live site. Add a description,
    // stack, and links, then remove `hidden`.
    description: "",
    stack: [],
    hidden: true,
  },
  {
    title: "SnowDay Class",
    // TODO(Luka): not found in this repo, its git history, or the live site. Add a description,
    // stack, and links, then remove `hidden`.
    description: "",
    stack: [],
    hidden: true,
  },
  {
    title: "Real Estate Manager",
    description: "Listings app for adding, filtering, and viewing properties, with form validation and infinite scroll on a REST API.",
    stack: ["React", "TypeScript", "REST"],
    links: {
      live: "https://redberry2-project-luka-butskhrikidze.vercel.app/",
      source: "https://github.com/lukabuts/redberry2",
    },
  },
  {
    title: "Galaxy Chronicles",
    description: "Star Wars explorer for characters, films, starships, species, and planets, using SWAPI with React Query.",
    stack: ["React", "TypeScript", "React Query", "Tailwind CSS"],
    links: {
      live: "https://devs-data-junior-frontend-recruitment.vercel.app/",
      source: "https://github.com/lukabuts/DevsData-JuniorFrontend-Recruitment",
    },
  },
  {
    title: "Jobly",
    description: "Job search interface that loads listings from an API.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    links: {
      live: "https://job-search-code-with-luka.vercel.app/",
      source: "https://github.com/lukabuts/JobSearch",
    },
  },
  {
    title: "Blog Manager",
    description: "Frontend for writing and scheduling blog posts, with category filters, built against a REST API.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    links: {
      live: "https://redberry-luka-butskhrikidze.vercel.app/",
      source: "https://github.com/lukabuts/Redberry",
    },
  },
  {
    title: "Dictionary",
    description: "Word lookup with pronunciation audio, definitions, synonyms, and examples from a public API.",
    stack: ["JavaScript", "HTML", "CSS"],
    links: {
      live: "https://lukabuts.github.io/dictionary/",
      source: "https://github.com/lukabuts/dictionary",
    },
  },
  {
    title: "E-Learning Platform",
    // TODO(Luka): the previous site said this cut load times. No measurement exists, so that claim was removed.
    description: "Refactored and debugged an existing codebase for an e-learning site.",
    stack: ["JavaScript", "HTML", "SCSS"],
    links: {
      live: "https://edu.sandrosbooks.com/",
      source: "https://github.com/Mind1a/saganmanatlebloResursebi",
    },
  },
];

export const infrastructure = {
  intro: "A Raspberry Pi server at home that runs several of my projects.",
  items: [
    "Set up scheduled database backups.",
    "Moved a SQLite database between deployments.",
    "Built a dashboard that tracks hardware health, API activity, and database availability.",
    "Expose apps through Cloudflare Tunnels behind Nginx.",
  ],
  stack: ["Raspberry Pi", "Linux", "Nginx", "Cloudflare Tunnels", "SQLite"],
};

// ---------------------------------------------------------------------------
// AI tooling
// ---------------------------------------------------------------------------

export const aiTooling = {
  intro: "These tools are part of my daily work, both for writing code and for what I ship.",
  items: [
    {
      label: "Codex, Claude Code, Gemini Enterprise",
      text: "Part of my daily development and work.",
    },
    {
      label: "Gemini Enterprise",
      text: "Built a production agent on MySQL databases for business teams. I also use it in daily work.",
    },
    {
      label: "Google Cloud",
      text: "Cloud Run, IAM, and Vertex AI / Gemini run the production chatbots and the platform that manages them.",
    },
    {
      label: "MCP",
      text: "MCP servers are wired into the chatbots, and staff can attach them per bot.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Skills, certification, languages
// ---------------------------------------------------------------------------

export const skills: { label: string; items: string[] }[] = [
  {
    label: "AI & Cloud",
    items: ["Gemini Enterprise", "GCP (Cloud Run, IAM)", "Vertex AI / Gemini", "Chatbot and agent development", "MCP"],
  },
  { label: "AI-assisted development", items: ["Codex", "Claude Code", "Gemini Enterprise"] },
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Astro", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "NestJS", "Express", "PHP", "Laravel", "GraphQL", "REST"] },
  {
    label: "Data & DevOps",
    items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Linux", "Nginx", "Docker", "Git", "Cloudflare"],
  },
];

export const languages = [
  { name: "Georgian", level: "Native" },
  { name: "English", level: "C1" },
  { name: "German", level: "A2" },
];

export const certification = {
  name: "Associate Google Workspace Administrator",
  issuer: "Google Cloud",
  fullName: "Google Cloud Certified, Associate Google Workspace Administrator",
  issued: "2026-09-04",
  expires: "2029-09-04",
  credentialId: "90362f3a3bb94fcc9dfcb6a066416d86",
  // TODO(Luka): add the public verification URL (for example a Credly or Accredible link).
  verifyUrl: undefined as string | undefined,
};

/** Topics for JSON-LD knowsAbout. Kept short and factual. */
export const knowsAbout = [
  "Google Cloud",
  "Cloud Run",
  "Vertex AI",
  "Gemini Enterprise",
  "Model Context Protocol",
  "Chatbot development",
  "Next.js",
  "NestJS",
  "React",
  "TypeScript",
  "Laravel",
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-06" -> "Jun 2026", "2026-09-04" -> "Sep 4, 2026" */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = MONTHS[m - 1];
  return d ? `${month} ${d}, ${y}` : `${month} ${y}`;
}

export function experienceLabel(e: ExperienceEntry): string {
  return [e.company, e.type, e.location].filter(Boolean).join(", ");
}
