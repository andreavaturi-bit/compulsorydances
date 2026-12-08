# CompulsoryDances.com

The reference site on ice dance compulsory (pattern) dances. A fully static
site: no login, no database, no server at runtime.

- **Live domain:** https://compulsorydances.com
- **Stack:** [Astro](https://astro.build) 7 (static output) + Tailwind CSS 4
- **Package manager:** npm (`package-lock.json`)
- **Node:** 22.23.4 or newer (Astro 7 requirement)

## Commands

```bash
npm install       # or: npm ci
npm run dev       # local dev server
npm run build     # static build -> dist/
npm run preview   # serve dist/ locally
npm run check     # type-check .astro and .ts files
```

Build command: `npm run build`. Output directory: `dist/`.

## Why Astro

The site is reference content that has to be read by search engines and AI
crawlers, and used rinkside on phones with poor signal. That means: complete
HTML per page, and as little JavaScript as possible.

- **Every page is prerendered HTML.** `astro build` writes one
  `dist/dances/<slug>/index.html` per dance, with all the text in it. Crawlers
  that do not run JavaScript (most AI crawlers) get the full content.
- **Zero JavaScript by default.** Astro ships no framework runtime. The only
  scripts are three small inline-sized ones: the mobile menu, the list
  filter/search, and the dance-page tabs. Each is progressive enhancement: with
  JavaScript off, the menu is open, the list shows all 35 dances, and the dance
  page shows all five sections stacked.
- **No React islands.** The filters and tabs only toggle visibility of content
  that is already in the HTML, so a UI framework would add weight without
  adding anything. The old Manus build's React, Radix, tRPC and React Query are
  all gone.
- **Vite SSG was the alternative**, but it would still hydrate a React app on
  every page. Astro gets the same static output with a fraction of the client
  code.

Fonts (Playfair Display, Inter) are self-hosted through `@fontsource-variable`,
so there is no request to Google Fonts.

## Structure

```
astro.config.mjs        site URL, trailing-slash policy, Tailwind plugin
vercel.json             Vercel build + static output settings
client/public/          static assets (astro publicDir)
  images/               the vintage photographs (unchanged from the Manus build)
  favicon.svg
src/
  data/
    dances.ts           THE CONTENT: all 35 dances
    dances-earlier-seed.ts  extra fields from an earlier 8-dance seed (not rendered)
    videos.ts           per-dance videos (empty for now)
    levels.ts           level labels and badge colours
    site.ts             site name, URL, default description, social image
    types.ts            Dance, DanceVideo, Level
  lib/                  formatting + URL helpers, dance lookups
  layouts/Base.astro    <head> (title, description, canonical, OG/Twitter, JSON-LD), nav, footer
  components/           Navigation, Footer, DanceCard, LevelBadge, Stars, Ornament, Placeholder
  pages/
    index.astro         /
    dances/index.astro  /dances/            list + client-side level filter and search
    dances/[slug].astro /dances/<slug>/     one page per dance
    404.astro
    sitemap.xml.ts      /sitemap.xml
    robots.txt.ts       /robots.txt
    llms.txt.ts         /llms.txt
    llms-full.txt.ts    /llms-full.txt
  styles/global.css     Dark Sepia design tokens
docs/                   design notes and the old to-do list from the Manus build
```

## Editing content

Everything about a dance lives in `src/data/dances.ts`. Edit a record and
rebuild; the dance page, the list, the sitemap, `llms.txt` and the structured
data all follow. To add a dance, add a record with a unique `slug`.

To add videos, add records to `src/data/videos.ts` with the matching
`danceSlug`; the Videos tab stops showing its placeholder for that dance.

Sections with no content yet (pattern diagrams, videos, music tracks, detailed
technical requirements) render a clearly marked "Coming soon" block via
`src/components/Placeholder.astro`.

## SEO

- Unique `<title>` and meta description per page; canonical URLs on
  `https://compulsorydances.com` with a trailing slash everywhere.
- Open Graph and Twitter card tags on every page.
- JSON-LD: `WebSite` + `Organization` on the home page; `BreadcrumbList` +
  `CollectionPage`/`ItemList` on the list; `BreadcrumbList` + `Article` on each
  dance page.
- `/sitemap.xml`, `/robots.txt` (all crawlers allowed, AI crawlers named
  explicitly), `/llms.txt` and `/llms-full.txt` are generated from the data at
  build time.
- One `<h1>` per page, `lang="en"`.

## Deployment (Vercel)

`vercel.json` sets the build command, the `dist` output directory and
`trailingSlash: true`, so `/dances/dutch-waltz` redirects to
`/dances/dutch-waltz/`. There is no SPA rewrite: unknown URLs get a real 404
with `dist/404.html`.

## History

This replaced a Manus-generated app (React/Vite + Express/tRPC + MySQL + Manus
OAuth). The dance data was migrated from its seed script; comments, likes,
login and the database were removed. `docs/` keeps the original design-variant
notes (the "Dark Sepia" look is Variante B) and the old to-do list.
