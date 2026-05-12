# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

KYROD AUTO — a single-page marketing/e-commerce site for a Jamaica auto body & accessories shop. React 19 + TypeScript + Vite. Product/service content is served from static data files. The Contact form writes submissions to a Supabase (PostgreSQL) database.

## Commands

- `npm run dev` — start Vite dev server with HMR
- `npm run build` — type-check (`tsc -b` across `tsconfig.app.json` and `tsconfig.node.json` references) then build production bundle to `dist/`
- `npm run lint` — ESLint over `**/*.{ts,tsx}` (flat config in `eslint.config.js`)
- `npm run preview` — serve the production build locally

There is no test runner configured.

## Architecture

**Routing.** `src/App.tsx` mounts `BrowserRouter` with four routes: `/`, `/services`, `/contact`, `/shop`. The catch-all `*` route renders `Home` (no 404 page). `Shop` is intentionally lazy-loaded via `React.lazy` + `Suspense` (see the `// bundle-dynamic-imports rule` comment) — keep it that way; the eager pages (`Home`, `Services`, `Contact`) ship in the main chunk.

**Data.** All product/service content lives as typed static arrays in `src/data/products.ts` and `src/data/services.ts`. The Contact form submits to Supabase via `src/lib/supabase.ts` — it inserts a row into the `contact_submissions` table (columns: `id`, `name`, `email`, `phone`, `service`, `message`, `submitted_at`). The Supabase client is initialised from `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` env vars. The table has RLS enabled with an INSERT-only anon policy — never expose the service role key on the frontend.

**Pages.** Each page in `src/pages/` is paired with a co-located `.css` file (e.g. `Home.tsx` ↔ `Home.css`). `Navbar` and `Footer` follow the same pattern in `src/components/`. Pages call `window.scrollTo(0, 0)` on mount to reset scroll across route changes.

**Design system.** Global tokens — color palette (dark navy + chrome + blue/gold accents), typography (`Barlow Condensed` display, `DM Sans` body), spacing, radii, shadows, easing — are CSS custom properties on `:root` in `src/index.css`. Always reference these (`var(--navy)`, `var(--accent)`, `var(--space-lg)`, `var(--ease)`) rather than hard-coding values. Shared utility classes live there too: `.container`, `.section-label`, `.section-title`, `.page-hero`, plus animation keyframes (`fadeUp`, `fadeIn`, `slideRight`, `shimmer`, `pulse-glow`).

**Scroll-reveal animation pattern.** Several pages use `IntersectionObserver` to add a `.visible` class to `.fade-card` (or `.product-card`) elements as they enter the viewport, with a per-card `transitionDelay`/`animationDelay` for staggered reveals. See `Home.tsx` and `Shop.tsx` for the canonical implementation — replicate that pattern when adding new scroll-animated sections, and don't forget to `observer.disconnect()` on cleanup.

**Icons.** `react-icons/fa` is used. Service data stores icon *names* as strings (`'FaCar'`, etc.); pages map them to components via a local `iconMap: Record<string, React.ReactElement>` (see `Home.tsx`). Add new icons to that map when extending services.
