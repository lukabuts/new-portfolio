export interface SkillGroup {
  label: string;
  path: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "AI & Cloud",
    path: "~/skills/ai-cloud",
    items: [
      "Gemini Enterprise",
      "GCP (Cloud Run, IAM)",
      "Vertex AI / Gemini",
      "Chatbot and agent development",
      "MCP",
    ],
  },
  {
    label: "AI-assisted development",
    path: "~/skills/ai-dev",
    items: ["Codex", "Claude Code", "Gemini Enterprise"],
  },
  {
    label: "Frontend",
    path: "~/skills/frontend",
    items: ["React", "Next.js", "TypeScript", "Astro", "Tailwind CSS"],
  },
  {
    label: "Backend",
    path: "~/skills/backend",
    items: ["Node.js", "NestJS", "Express", "PHP", "Laravel", "GraphQL", "REST"],
  },
  {
    label: "Data & DevOps",
    path: "~/skills/data-devops",
    items: ["MySQL", "PostgreSQL", "MongoDB", "SQLite", "Linux", "Nginx", "Docker", "Git", "Cloudflare"],
  },
];
