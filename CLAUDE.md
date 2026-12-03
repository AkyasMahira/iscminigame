# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` / `npm start` — production build / serve
- `npm run lint` — ESLint (flat config, `eslint.config.mjs`)
- No test runner is configured.

## Next.js version warning

`AGENTS.md` states this Next.js (16.x) has breaking changes versus common knowledge. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next-specific code. `next.config.ts` enables `cacheComponents` and `partialPrefetching`, and the root layout uses the global `LayoutProps<"/">` type.

## Architecture

WONLANDIA: a single-page, Indonesian-language landing site (mascots Suro & Boyo) with a dark synthwave look. `DESIGN.md` (in Indonesian) is the visual spec: palette, typography, layout. Check it before changing UI.

- `src/app/page.tsx` stacks the sections: `Navbar`, `Hero`, `NewsSection`, `Leaderboard`, `ContactFooter`. All sections live in `src/components/`. `hero`, `leaderboard`, `navbar` and `news-section` are client components (`"use client"`).
- `src/components/icons.tsx` and `mascots.tsx` hold inline SVG icons and mascot art. There are no image assets.
- `ChamferBox` is the shared bordered, angled-corner container. It uses a 1px gradient border built from a padded outer wrapper and an inner panel, both with the `clip-chamfer` utility.
- `src/lib/utils.ts` has `cn()`, a minimal class joiner. It is not `clsx` or `tailwind-merge`, so it does not resolve conflicting Tailwind classes.
- Path alias: `@/*` → `src/*`.

## File map (read this instead of grepping)

```
src/
  app/
    layout.tsx        root layout: fonts (Orbitron, Plus Jakarta), metadata, <html lang="id">
    page.tsx          Navbar → <main> Hero, NewsSection, Leaderboard, ContactFooter
    globals.css       @theme tokens, keyframes, utilities (see Styling)
  components/
    chamfer-box.tsx   ChamferBox (angled-corner bordered container)
    contact-footer.tsx ContactFooter (CONTACTS, PARTNERS, ACCENTS consts)
    hero.tsx          Hero, Skyline, BUILDINGS (client; play/pause animation)
    icons.tsx         inline SVG icons: TriangleLogo, User, Search, WhatsApp, Instagram,
                      TikTok, ChevronLeft/Right, Pause, Play, ArrowDown, Ufo, Car
    leaderboard.tsx   Leaderboard (client)
    mascots.tsx       Suro, Boyo, NewsReporter (SVG art)
    model-viewer.tsx  ModelViewer: wraps @google/model-viewer, dynamic-imported in an effect
    navbar.tsx        Navbar (client)
    news-section.tsx  NewsSection (client); uses ModelViewer with /models/wowon.glb
  lib/utils.ts        cn()
public/models/wowon.glb   3D model
DESIGN.md                 visual spec (Indonesian)
contoh halaman *.png      UI mockups for the not-yet-built pages "Buy Boneka" and "Find Your Boneka"
```

Only the landing page exists. There is one route (`/`), no API, no data layer, no tests. Content is hardcoded in each component.

## Rules

- Do not re-read or grep files listed above to learn their purpose; open one only when editing it.
- New icons go in `icons.tsx`, new mascots in `mascots.tsx`; do not add image files.
- Reuse `ChamferBox` and `cn()` rather than writing new bordered containers or class joiners.
- UI copy is Indonesian. Keep `lang="id"`.
- `graphify-out/` is gitignored; `graphify-out/GRAPH_REPORT.md` can answer structure questions.
- Verify with `npm run lint` and `npx tsc --noEmit`.

## Styling

- Tailwind v4 is configured in CSS, with no `tailwind.config`. Theme tokens are in the `@theme` block of `src/app/globals.css` (`night`, `panel`, `well`, `cyber`, `magenta`, `royal`, `gold`, `blaze`, `tangerine`, `mist`, `ash`). Custom animations (`animate-float`, etc.) and utilities such as `clip-chamfer` are also defined there. Use these tokens, not raw hex values.
- Turbopack is wired to process `*.css` through `@tailwindcss/turbopack` in `next.config.ts`.
- Custom utilities in `globals.css` (`@layer utilities`): `font-display`, `clip-chamfer`, `clip-chamfer-sm`, `clip-hex`, `text-glow`, `text-glow-soft`, `text-glow-pink`, `text-glow-gold`, `bg-grid-floor`, `starfield`, `synth-sun`, `glass-nav`, `paused` (pauses animations), `cyber-scroll`. Animations: `animate-float`, `-float-slow`, `-drift`, `-twinkle`, `-grid`, `-pulse-glow`, `-scan`.
- Fonts are set in `layout.tsx` with `next/font/google`: Orbitron (`font-display`) and Plus Jakarta Sans (`font-body`).
