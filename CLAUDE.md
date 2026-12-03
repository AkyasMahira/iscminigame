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

## Styling

- Tailwind v4 is configured in CSS, with no `tailwind.config`. Theme tokens are in the `@theme` block of `src/app/globals.css` (`night`, `panel`, `well`, `cyber`, `magenta`, `royal`, `gold`, `blaze`, `tangerine`, `mist`, `ash`). Custom animations (`animate-float`, etc.) and utilities such as `clip-chamfer` are also defined there. Use these tokens, not raw hex values.
- Turbopack is wired to process `*.css` through `@tailwindcss/turbopack` in `next.config.ts`.
- Fonts are set in `layout.tsx` with `next/font/google`: Orbitron (`font-display`) and Plus Jakarta Sans (`font-body`).
