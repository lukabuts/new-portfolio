export const site = {
  name: "Luka Butskhrikidze",
  role: "Cloud & AI Engineer and Full Stack Developer",
  shortRole: "Cloud & AI Engineer",
  location: "Tbilisi, Georgia",
  email: "butskhrikidzeluka0@gmail.com",
  github: "https://github.com/lukabuts",
  linkedin: "https://linkedin.com/in/luka-butskhrikidze",
  website: "https://lukabuts.site",
  resumePdf: "/luka_butskhrikidze_resume.pdf",
  resumeDownloadName: "Luka Butskhrikidze - Cloud & AI Engineer.pdf",
  summary:
    "Cloud & AI Engineer building production chatbots and agents on Google Cloud with Gemini Enterprise, and full-stack web apps with Next.js and NestJS. Uses Codex and Claude Code daily.",
  metaDescription:
    "Luka Butskhrikidze, Cloud & AI Engineer in Tbilisi. Builds production chatbots and agents on Google Cloud with Gemini Enterprise, and full-stack web apps with Next.js and NestJS.",
};

export const nav = [
  { label: "~/home", href: "/" },
  { label: "~/projects", href: "/projects/" },
  { label: "~/about", href: "/about/" },
  { label: "~/experience", href: "/experience/" },
  { label: "~/contact", href: "/contact/" },
];

export const aiTooling = {
  intro: "Tools I use every day for development and in the systems I ship.",
  items: [
    {
      label: "Codex, Claude Code, Gemini Enterprise",
      path: "~/ai/daily",
      text: "Part of my daily development and work.",
    },
    {
      label: "Gemini Enterprise",
      path: "~/ai/gemini-enterprise",
      text: "Built a production agent connected to MySQL databases for business teams, and use it in daily work.",
    },
    {
      label: "Google Cloud Platform",
      path: "~/ai/gcp",
      text: "Cloud Run, IAM, and Vertex AI / Gemini power the production chatbots and the management platform.",
    },
    {
      label: "MCP",
      path: "~/ai/mcp",
      text: "MCP servers are wired into chatbots, and staff can attach them per bot.",
    },
  ],
};

export const certification = {
  name: "Associate Google Workspace Administrator",
  issuer: "Google Cloud",
  fullName: "Google Cloud Certified, Associate Google Workspace Administrator",
  issued: "2026-09-04",
  issuedLabel: "Sep 04, 2026",
  expires: "2029-09-04",
  expiresLabel: "Sep 04, 2029",
  credentialId: "90362f3a3bb94fcc9dfcb6a066416d86",
  // TODO(Luka): add public verification URL (e.g. Credly or Accredible link) when available.
  verifyUrl: undefined as string | undefined,
};

export const languages = [
  { name: "Georgian", level: "Native" },
  { name: "English", level: "C1" },
  { name: "German", level: "A2" },
];

export const infrastructure = {
  title: "Self-hosted infrastructure",
  path: "~/projects/infrastructure",
  intro: "A Raspberry Pi server at home running several of my apps behind Nginx and Cloudflare Tunnels.",
  items: [
    "Set up scheduled database backups.",
    "Moved a SQLite database between deployments.",
    "Built a dashboard tracking hardware health, API activity, and database availability.",
  ],
  stack: ["Raspberry Pi", "Linux", "Nginx", "Cloudflare Tunnels", "SQLite"],
};
