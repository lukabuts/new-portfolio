# lukabuts.site

Personal portfolio for Luka Butskhrikidze, built with Astro and Tailwind CSS.

## Content

All copy, projects, experience, skills, and certification data live in `src/data/profile.ts`. The home page, `/resume/`, `/llms.txt`, JSON-LD, Open Graph image, and PDF resume all read from that file.

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server at `localhost:4321` |
| `npm run check` | Run `astro check` for TypeScript and template errors |
| `npm run build` | Build the static site to `dist/` |
| `npm run assets` | Regenerate `public/luka_butskhrikidze_resume.pdf`, `public/og.png`, and favicons from `dist/` using local Chrome |
| `npm run preview` | Preview the production build locally |

After editing `src/data/profile.ts`, run `npm run build`, then `npm run assets`, then `npm run build` again to keep the PDF resume and Open Graph image in sync.
