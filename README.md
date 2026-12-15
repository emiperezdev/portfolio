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

- `src/i18n/` — translated copy (`en.ts`, `es.ts`) typed by `types.ts`; locales are listed in `config.ts`
- `src/data/shared.ts` — language-independent data (links, stacks, images); `content.ts` merges it with a dictionary via `getContent(locale)`
- `src/pages/` — `index.astro` (English, `/`) and `es/index.astro` (Spanish, `/es/`); both render `components/HomePage.astro`
- `src/components/` — Astro components; `ui/` holds the shadcn/ui button
- `src/lib/` — shared constants and class presets (theme, sections, button styles)
- `src/scripts/` — small client scripts: scroll reveal, experience timeline, hide-on-scroll nav
- `public/` — CV (PDF) and favicon. `robots.txt` is generated from the site URL in `astro.config.mjs`

## Adding a language

Add it to `LOCALES` in `src/i18n/config.ts`, create its dictionary (TypeScript will flag missing keys), register it in `dictionaries.ts`, and add `src/pages/<locale>/index.astro`.

## Project screenshots

Screenshots live in `src/assets/projects/` and are wired up in `src/data/shared.ts`.
