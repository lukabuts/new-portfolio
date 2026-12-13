export interface ExperienceEntry {
  title: string;
  company: string;
  meta?: string;
  link?: string;
  period: string;
  start: string;
  end?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experience: ExperienceEntry[] = [
  {
    title: "Cloud & AI Engineer",
    company: "Geosoft",
    meta: "Full-time",
    period: "06/2026 to Present",
    start: "2026-06",
    summary:
      "Building a chatbot management platform on Google Cloud, a Gemini Enterprise database agent, and internal automation workflows.",
    highlights: [
      "Built a chatbot management platform on Google Cloud so non-technical staff can create and manage chatbots without an engineer for each new bot.",
      "Staff write bot instructions and add files, text, or Google Docs as knowledge. Bots run on Cloud Run using Gemini, and MCP servers can be attached.",
      "Built a dashboard for each bot with website embed via CDN, Telegram, Viber, Messenger, and Instagram connections, and team-based conversation handling.",
      "Added Google Calendar booking and visitor contact capture for client websites.",
      "Built a Gemini Enterprise agent connected to production MySQL databases, so business teams can ask questions about their data in natural language.",
      "Automated a company-wide 2FA compliance workflow that finds unprotected accounts and sends employees guided activation reminders.",
      "Worked across the backend, cloud setup, and user-facing interface.",
    ],
    stack: [
      "GCP",
      "Cloud Run",
      "Vertex AI / Gemini",
      "Gemini Enterprise",
      "MCP",
      "MySQL",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Tugonn Schweiz",
    meta: "Freelance, part-time, Remote (Switzerland)",
    period: "06/2026 to Present",
    start: "2026-06",
    summary:
      "Building the Next.js frontend and NestJS API on PostgreSQL for a social platform with communities, posts, events, and messaging.",
    highlights: [
      "Building the Next.js frontend and NestJS API on PostgreSQL for a social platform with communities, posts, events, and messaging.",
      "Work in a distributed team using async communication and code review.",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript"],
  },
  {
    title: "Full Stack Developer",
    company: "Personal Projects",
    period: "11/2025 to 05/2026",
    start: "2025-11",
    end: "2026-05",
    summary:
      "Built full-stack web apps and self-hosted them on a home Linux server through Cloudflare Tunnels.",
    highlights: [
      "Built full-stack apps in React, Next.js, Node.js, PHP, and Laravel.",
      "Self-hosted apps on a home Linux server through Cloudflare Tunnels.",
    ],
    stack: ["React", "Next.js", "Node.js", "PHP", "Laravel"],
  },
  {
    title: "Frontend Developer & Lector",
    company: "UniLab",
    period: "11/2024 to 10/2025",
    start: "2024-11",
    end: "2025-10",
    summary:
      "Delivered client web apps in a 5-person team, gathered requirements with clients, and mentored frontend interns.",
    highlights: [
      "Delivered 14+ projects for about 10 clients in a 5-person team using React, TypeScript, SCSS, and Tailwind CSS.",
      "Gathered requirements directly with clients.",
      "Mentored 3 frontend interns.",
    ],
    stack: ["React", "TypeScript", "SCSS", "Tailwind CSS"],
  },
];
