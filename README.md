# Galería Bolós

Website for Galería Bolós in the Zona Colonial of Santo Domingo: a gallery for contemporary Haitian and Dominican art, the furniture studio Studio Santa Barbara and a craft shop under one roof. Purchases are inquiry based, with worldwide shipping.

The full brief, including the design rules that take precedence over everything else (section 14), lives in [`docs/masterprompt.md`](docs/masterprompt.md). The site is built phase by phase as described there.

## Stack

- [Astro](https://astro.build) with static output, prefetch and i18n routing (English at `/`, Spanish at `/es/`)
- Svelte 5 only for interactive islands
- `astro:assets` for AVIF/WebP images
- Vanilla CSS with custom properties (`src/styles/tokens.css`), no CSS framework, no animation library
- Self-hosted variable fonts: Bricolage Grotesque (display) and Hanken Grotesk (text)

## Run locally

Requires Node 22.

```bash
npm install
npm run dev       # http://127.0.0.1:4721
```

Other scripts:

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `npm run build`   | Static build into `dist/`       |
| `npm run preview` | Serves the build on port 4721   |
| `npm run check`   | Type and template checks        |
| `npm run lint`    | ESLint for TS, Astro and Svelte |
| `npm run format`  | Prettier for the whole project  |

## Structure

```
docs/masterprompt.md       brief and design rules
src/assets/images/space/   real photos of the gallery
src/components/            layout, editorial, landing, motifs, ui, islands
src/content/               content collections (works, artists, team, impressions)
src/data/site.ts           address, hours, contact, social links
src/i18n/                  UI strings and localized routes
src/layouts/BaseLayout.astro
src/styles/                tokens.css, global.css
src/utils/seo.ts           JSON-LD builders
```

## Adding content files

- **Work photos:** `src/assets/images/works/<work-id>.jpg` (the id is the YAML file name in `src/content/works/`). Placeholders disappear automatically.
- **Newest works on the landing page:** the wall on the home page shows the 15 newest works. Set `added: YYYY-MM-DD` (the date a work came into the gallery) in its YAML file; works without a date come after the dated ones, in their `order`. The gallery page always lists every work.
- **Hero 3D models:** three slots, `src/assets/models/hero-1.glb` (large, on top), `hero-2.glb` and `hero-3.glb` (smaller, beneath), each with an optional still `hero-<n>-poster.webp`. Describe each model in `home.model.<n>.alt` in `src/i18n/ui.ts`. A model faces +Z; nodes named `Head` and `Eyes` turn on their own, otherwise the whole model turns. A slot without a model shows "3D model follows". three.js is loaded lazily only when a model exists.

## TODO convention

Facts that are not confirmed (address, opening hours, phone, email, WhatsApp, social links, surnames, prices, bios) are written as `TODO: …` and are never guessed. Structured data skips TODO values automatically. List all open items with:

```bash
grep -rn "TODO" src
```

The production domain is a placeholder in `astro.config.mjs` (`site`).
