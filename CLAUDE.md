# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **Aturan kerja, perintah, dan alur handoff ada di `AGENTS.md` (sumber kebenaran).**
> File ini hanya memuat peta file, arsitektur, dan catatan styling. Jangan menaruh aturan baru di sini.

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` / `npm start` — production build / serve
- `npm run lint` — ESLint (flat config, `eslint.config.mjs`)
- `npm test` — Vitest; integration tests require the local wonlandia database and dev seed.

## Next.js version warning

Next.js 16.x has breaking changes versus common knowledge (noted in `AGENTS.md`). Read the relevant guide in `node_modules/next/dist/docs/` before writing Next-specific code. `next.config.ts` enables `cacheComponents` and `partialPrefetching`, and the root layout uses the global `LayoutProps<"/">` type.

## Architecture

WONLANDIA: a single-page, Indonesian-language landing site (mascots Suro & Boyo) with a dark synthwave look. `DESIGN.md` (in Indonesian) is the visual spec: palette, typography, layout. Check it before changing UI.

- `src/app/page.tsx` stacks the sections: `Navbar`, `Hero`, `NewsSection`, `Leaderboard`, `ContactFooter`. All sections live in `src/components/`. `hero`, `leaderboard`, `navbar` and `news-section` are client components (`"use client"`).
- `src/components/icons.tsx` and `mascots.tsx` hold inline SVG icons and mascot art. There are no image assets.
- `ChamferBox` is the shared bordered, angled-corner container. It uses a 1px gradient border built from a padded outer wrapper and an inner panel, both with the `clip-chamfer` utility.
- `src/lib/utils.ts` has `cn()`, a minimal class joiner, plus `formatRupiah()` and `formatRupiahShort()` for full and compact Rupiah amounts. `cn()` is not `clsx` or `tailwind-merge`, so it does not resolve conflicting Tailwind classes.
- Path alias: `@/*` → `src/*`.

## File map (read this instead of grepping)

```
src/
  app/
    layout.tsx        root layout: fonts (Orbitron, Plus Jakarta), metadata, <html lang="id">
    page.tsx          Navbar → <main> Hero, NewsSection, Leaderboard, ContactFooter
    buy/page.tsx      /buy route shell → components/buy/buy-boneka
    find/page.tsx     /find route shell → components/find/find-boneka
    login/page.tsx    /login route shell → components/auth/auth-form (mode login)
    register/page.tsx /register route shell → components/auth/auth-form (mode register)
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
    auth/             auth-form.tsx (username login + atomic registration), logout-button.tsx
    buy/              buy-boneka.tsx (4-step checkout, client), boneka-box.tsx (CSS 3D box,
                      EDITIONS), shipping-form.tsx (Shipping type, validateShipping)
    find/             find-boneka.tsx (API search + NFC), use-nfc.ts, qr-scanner.tsx,
                      profile-preview.tsx, data.ts (public DTO types only)
  lib/utils.ts        cn(), formatRupiah(), formatRupiahShort()
  lib/                db.ts, auth.ts/auth-client.ts, registration.ts (atomic transaction),
                      codes.ts, roles.ts/session.ts, dashboard.ts, profiles.ts,
                      rate-limit.ts (atomic DB counter), http.ts
  proxy.ts            optimistic cookie redirect; server pages revalidate sessions
prisma/               schema.prisma, migrations/, seed.ts
tests/                Vitest business rules + local database integration
public/models/wowon.glb   3D model
DESIGN.md                 visual spec (Indonesian)
```

Routes: `/`, `/buy`, `/find`, `/find/[code]`, `/login`, `/register`, `/dashboard`,
`/dashboard/[section]`, `/admin`. API: `/api/register`, `/api/auth/[...all]`,
`/api/activation/[code]`, `/api/find/[code]`. PostgreSQL + Prisma and Better Auth.
Payment remains simulated. Dashboard menus are locked placeholders; no economy yet.

## Rules

Aturan wajib, larangan, dan alur kerja ada di **`AGENTS.md`**. Catatan khusus file ini:

- Do not re-read or grep files listed above to learn their purpose; open one only when editing it.
- `graphify-out/` is gitignored; `graphify-out/GRAPH_REPORT.md` can answer structure questions.

## Styling

- Tailwind v4 is configured in CSS, with no `tailwind.config`. Theme tokens are in the `@theme` block of `src/app/globals.css` (`night`, `panel`, `well`, `cyber`, `magenta`, `royal`, `gold`, `blaze`, `tangerine`, `mist`, `ash`). Custom animations (`animate-float`, etc.) and utilities such as `clip-chamfer` are also defined there. Use these tokens, not raw hex values.
- Turbopack is wired to process `*.css` through `@tailwindcss/turbopack` in `next.config.ts`.
- Custom utilities in `globals.css` (`@layer utilities`): `font-display`, `clip-chamfer`, `clip-chamfer-sm`, `clip-hex`, `text-glow`, `text-glow-soft`, `text-glow-pink`, `text-glow-gold`, `bg-grid-floor`, `starfield`, `synth-sun`, `glass-nav`, `paused` (pauses animations), `cyber-scroll`. Animations: `animate-float`, `-float-slow`, `-drift`, `-twinkle`, `-grid`, `-pulse-glow`, `-scan`.
- Fonts are set in `layout.tsx` with `next/font/google`: Orbitron (`font-display`) and Plus Jakarta Sans (`font-body`).
