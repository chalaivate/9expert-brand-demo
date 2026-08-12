@AGENTS.md

# 9Expert Brand CI Demo

A single-purpose **Next.js 16 App Router** demo site that showcases the 9Expert Training brand
identity (colors, typography, UI components) and a few realistic marketing pages built on top of it.
All UI copy is **Thai**; headings/brand words are English. There is **no backend** — forms are
demo-only and reset to a success state in local component state.

The footer states it explicitly: *"This is a Brand CI Demo — Not the official 9Expert website."*
Keep that framing when adding pages.

## Read the bundled Next.js docs first

Per `AGENTS.md`, this is Next.js **16.2.2**, which differs from most training data. Version-matched
docs ship inside the package — read the relevant page before writing routing, caching, image,
metadata, or config code:

```
node_modules/next/dist/docs/01-app/01-getting-started/   # layouts, images, fonts, metadata, css
node_modules/next/dist/docs/01-app/02-guides/            # forms, prefetching, instant-navigation
node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md   # v16 breaking changes
node_modules/next/dist/docs/01-app/03-api-reference/
```

Things that bite in v16 specifically: Turbopack is the default bundler, request APIs
(`params`, `searchParams`, `cookies`, `headers`) are **async**, `middleware` became `proxy`,
`images.domains` is deprecated in favor of `remotePatterns` (already used here), and ESLint uses
flat config.

## Commands

| Command | Notes |
| --- | --- |
| `npm install` | Not committed; `node_modules/` is gitignored. |
| `npm run dev` | Next dev server on **:3000** with Turbopack (v16 default). |
| `./dev.sh` | Alternative launcher: **port 3001** and **`--webpack`** (opts out of Turbopack). Use it when reproducing a webpack-only issue; otherwise prefer `npm run dev`. |
| `npm run build` | Production build. Verified green — all 6 routes prerender as static. |
| `npm start` | Serve the production build. |
| `npm run lint` | Flat-config ESLint (`eslint-config-next` core-web-vitals + typescript). |

There is **no test suite** and no CI workflow in the repo. Verification = `npm run build` +
`npm run lint` + looking at the page.

### Known lint baseline

`npm run lint` is **not clean today** — 3 errors, 6 warnings. Don't assume you broke something:

- `app/register/page.tsx:71` and `:290` — raw `<a href="/">` instead of `next/link` (errors)
- `components/Navbar.tsx:24` — `setMounted(true)` inside `useEffect` trips `react-hooks/set-state-in-effect` (error). It's the standard next-themes hydration guard; the theme toggle only renders after mount.
- `app/layout.tsx:22,26` — `@next/next/no-page-custom-font` for the CDN `<link>` fonts (warnings)
- Unused imports in `components/StatsSection.tsx` and `components/UIComponents.tsx` (warnings)

Fix these if you touch the surrounding code; don't do a repo-wide lint sweep unless asked.

## Layout of the code

```
app/
  layout.tsx                        root layout — <html lang="th">, font <link>s, ThemeProvider, metadata
  page.tsx                          home: the design-system showcase (server component)
  globals.css                       Tailwind v4 entry + ALL design tokens (see below)
  register/page.tsx                 registration form (client, demo-only submit)
  contact/page.tsx                  contact form + info cards (client, demo-only submit)
  course/claude-ai-agent/page.tsx   sample course detail page
  articles/claude-cowork-mode/page.tsx   sample article page
components/                         all presentational; every file is "use client"
  Navbar.tsx  Footer.tsx  PageHeader.tsx  SectionHeader.tsx  ThemeProvider.tsx
  HeroSection.tsx  ColorPalette.tsx  TypographySection.tsx
  UIComponents.tsx  LiveExamples.tsx  Reviews.tsx  StatsSection.tsx
hooks/
  useInView.ts                      IntersectionObserver → { ref, isVisible }, fires once
  useCountUp.ts                     rAF count-up with cubic ease-out, gated on a `start` flag
```

- Import alias: `@/*` → repo root (`@/components/Navbar`, `@/hooks/useInView`).
- `app/page.tsx` is the **only** server component; it just composes the section components.
- Every other page starts with `"use client"` because they use `useState`/hooks. Consequence:
  **only `app/layout.tsx` can export `metadata`** — a client page cannot. If a route needs its own
  title/description, split it: keep `page.tsx` as a server component exporting `metadata`, and move
  the interactive body into a client child component.

## Design system (the point of this repo)

**All tokens live in `app/globals.css`.** Tailwind v4 CSS-first config — there is **no
`tailwind.config.js`** and adding one is the wrong move. Define new tokens inside `@theme inline`.

Every `--color-9e-*` token becomes a utility automatically: `bg-9e-primary`, `text-9e-navy`,
`border-9e-border-dark`, `from-9e-primary`, `fill-9e-lime-dk`, and opacity variants like
`bg-9e-primary/10`.

| Token | Hex | Use |
| --- | --- | --- |
| `9e-primary` | `#005CFF` | Primary blue — headings, links, key UI |
| `9e-bright` | `#2486FF` | Secondary blue, hover on primary |
| `9e-sky` | `#48B0FF` | Accent / gradient endpoint |
| `9e-ice` | `#F8FAFD` | Light section background |
| `9e-lime` / `-lt` / `-dk` | `#D4F73F` / `#E4FF6B` / `#B8D930` | CTA accent, and its hover / active states |
| `9e-slate` | `#808A95` | Secondary text, captions |
| `9e-navy` | `#0D1B2A` | Dark background, body text on light |
| `9e-card-dark` | `#132638` | Card surface in dark mode |
| `9e-border-dark` | `#1A2D42` | Border in dark mode |

Brand rules encoded in `components/ColorPalette.tsx` — follow them in new UI:

- Blues carry **60–70%** of the UI; lime is an accent at **5–10%** only.
- Lime on navy (~12.5:1) and lime on blue are fine. **Lime on white fails WCAG (~1.8:1)** — never
  use it for text or small UI.
- **Amber `#FFB020` is deprecated. Do not use it.**
- Primary CTA = `bg-9e-lime text-9e-navy` with `hover:bg-9e-lime-lt active:bg-9e-lime-dk`.
  Secondary = `border-2 border-9e-primary text-9e-primary hover:bg-9e-primary hover:text-white`.
  Ghost = `text-9e-primary hover:bg-9e-primary/5`.

**Typography:** LINE Seed Sans TH for Thai, Inter for English (fallback Noto Sans Thai). Loaded as
plain `<link>` tags in `app/layout.tsx` head from CDNs, **not** `next/font`. Ignore the README's
claim about Geist — that's leftover `create-next-app` boilerplate.

**Radii/shadows/animations:** `--radius-*`, `--shadow-*`, and `--animate-*` tokens are in
`@theme inline`; `animate-float` and `animate-slide-up` are in use. `animate-fade-in`,
`animate-pulse-slow`, and the `.reveal` / `.reveal.visible` classes are defined but currently unused —
components do their reveal with conditional Tailwind classes instead (see below).

**Dark mode:** `next-themes` with `attribute="class"`, `defaultTheme="light"`, `enableSystem={false}`
(`components/ThemeProvider.tsx`), plus `@custom-variant dark (&:where(.dark, .dark *))` in
`globals.css` so Tailwind's `dark:` follows the class rather than the media query. `<html>` carries
`suppressHydrationWarning`. **Every new surface needs a `dark:` pair** — e.g.
`bg-white dark:bg-9e-card-dark`, `text-9e-navy dark:text-white`,
`border-9e-navy/5 dark:border-9e-border-dark`.

## Conventions to match

**Page shell.** Sub-pages render `<Navbar />`, `<PageHeader title breadcrumbs />`, a
`<main className="bg-white dark:bg-9e-navy">`, then `<Footer />`. `PageHeader` supplies the
gradient banner and top padding that clears the fixed navbar; on the home page `HeroSection`'s
`min-h-screen` does that job instead.

**Scroll reveal.** Wrap a section in a `useInView()` ref and toggle classes — the established idiom is:

```tsx
const { ref, isVisible } = useInView();
<div ref={ref} className={`transition-all duration-700 ${
  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
```

Call `useInView()` once per independently-revealed block (see `LiveExamples.tsx`, which uses two).

**Section rhythm.** `py-20 lg:py-28 px-4` + `max-w-7xl mx-auto`, alternating
`bg-white dark:bg-9e-navy` and `bg-9e-ice dark:bg-9e-navy/95`, with a `<SectionHeader>` on top.
Content pages use `max-w-5xl` / `max-w-6xl` and `py-12 lg:py-16`.

**Cards.** `rounded-2xl bg-white dark:bg-9e-card-dark border border-9e-navy/5
dark:border-9e-border-dark`, plus `hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`.

**Icons.** `lucide-react` only, sized via the `size` prop (`size={16}`), colored with `className`.

**Navigation.** In-page anchors go through `Navbar`'s `handleNavClick`, which scrolls smoothly when
already on `/` and `router.push`es otherwise. Section ids in use: `#hero`, `#colors`, `#typography`,
`#components`, `#courses`, `#reviews`, `#stats`, `#footer`. Cross-page links use `next/link`.

**Focus states.** Interactive elements carry
`focus:outline-none focus-visible:ring-2 focus-visible:ring-9e-primary`. Keep that — the demo is
also an accessibility showcase.

**Images.** The 9Expert logo is remote (`www.9experttraining.com`, allowlisted in
`next.config.ts` → `images.remotePatterns`) and rendered with `next/image` + `unoptimized` because
it's an SVG. Dark mode recolors it with `dark:brightness-0 dark:invert`.

**Forms.** `useState` for fields, `e.preventDefault()` then `setSubmitted(true)`. No API routes, no
server actions, no persistence — and the UI says so ("หน้านี้เป็น Demo — ข้อมูลไม่ถูกบันทึกจริง").
Don't add a real backend unless asked.

**Content data.** Courses, pricing plans, reviews, stats, and nav links are plain typed arrays at the
top of their component file. Extend those arrays rather than introducing a CMS or fetch layer.

## Git

Work on the branch you were assigned, commit with a descriptive message, and
`git push -u origin <branch>`. `main` is the default branch. Existing history is small and
feature-shaped ("Add course detail and article pages with Brand CI").
