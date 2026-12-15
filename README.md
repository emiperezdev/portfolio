# Portfolio — Emiliano Pérez Murillo

Personal portfolio built with Astro, Tailwind CSS v4 and shadcn/ui. Static output, almost no client JavaScript.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Type-check `.astro` and `.ts` files |
| `npm run lint` | Lint `.ts` / `.tsx` files |

## Structure

- `src/data/content.ts` — all site content (profile, projects, experience, skills)
- `src/pages/index.astro` — the page
- `src/components/` — Astro components; `ui/` holds shadcn/ui components
- `src/layouts/Layout.astro` — head/SEO, fonts, theme + reveal scripts
- `public/` — CV (PDF), favicon, robots.txt

## Project screenshots

Screenshots live in `src/assets/projects/` and are wired up in `src/data/content.ts`.
