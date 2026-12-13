import type { APIRoute } from "astro";
import { site, aiTooling, certification } from "../data/site";
import { experience } from "../data/experience";
import { projects } from "../data/projects";

export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.summary}`,
    "",
    `${site.role}, based in ${site.location}.`,
    "",
    "## Current work",
    ...experience
      .filter((e) => !e.end)
      .map((e) => `- ${e.title}, ${e.company}${e.meta ? `, ${e.meta}` : ""} (${e.period})`),
    "",
    "## Selected work",
    ...projects
      .filter((p) => p.featured)
      .map((p) => `- ${p.title}: ${p.problem ?? p.description} Stack: ${p.skills.join(", ")}.`),
    "",
    "## AI tools",
    ...aiTooling.items.map((i) => `- ${i.label}: ${i.text}`),
    "",
    "## Certification",
    `- ${certification.fullName}, issued ${certification.issuedLabel}, expires ${certification.expiresLabel}`,
    "",
    "## Pages",
    `- [Home](${site.website}/)`,
    `- [Projects](${site.website}/projects/)`,
    `- [Experience](${site.website}/experience/)`,
    `- [About](${site.website}/about/)`,
    `- [Contact](${site.website}/contact/)`,
    `- [Resume PDF](${site.website}${site.resumePdf})`,
    "",
    "## Contact",
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
