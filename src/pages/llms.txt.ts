import type { APIRoute } from "astro";
import {
  person,
  summary,
  experience,
  experienceLabel,
  featuredProjects,
  aiTooling,
  certification,
  formatDate,
} from "../data/profile";

export const GET: APIRoute = () => {
  const lines = [
    `# ${person.name}`,
    "",
    `> ${summary}`,
    "",
    `${person.role}, based in ${person.location}.`,
    "",
    "## Current work",
    ...experience
      .filter((e) => !e.end)
      .map((e) => `- ${e.role}, ${experienceLabel(e)}, since ${formatDate(e.start)}`),
    "",
    "## Selected work",
    ...featuredProjects.map((p) => `- ${p.title}: ${p.problem} Stack: ${p.stack.join(", ")}.`),
    "",
    "## AI tools",
    ...aiTooling.items.map((i) => `- ${i.label}: ${i.text}`),
    "",
    "## Certification",
    `- ${certification.fullName}, issued ${formatDate(certification.issued)}, expires ${formatDate(certification.expires)}`,
    "",
    "## Pages",
    `- [Home](${person.url}/): projects, experience, skills, and contact`,
    `- [Resume](${person.url}/resume/): full resume as plain text`,
    `- [Resume PDF](${person.url}${person.resumePdf})`,
    "",
    "## Contact",
    `- Email: ${person.email}`,
    `- LinkedIn: ${person.linkedin}`,
    `- GitHub: ${person.github}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
