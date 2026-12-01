# Bighorn Threads

**One-line:** Visually stunning Astro website for Bighorn Threads, a VP Promos DBA targeting Las Vegas construction and trades companies with branded apparel, screen printing, embroidery, and company stores.

**Target user:** Construction company owners, operations managers, and office managers in Las Vegas looking for branded workwear and promotional products.

---

## Tech Stack

- **Framework:** Astro 7.x (static pages, plus Cloudflare Pages Functions in `functions/`)
- **Styling:** Tailwind CSS 4.x via `@tailwindcss/vite`
- **Sitemap:** `@astrojs/sitemap`
- **Hosting:** Cloudflare Pages project `bighorn-threads`, deployed by GitHub Actions
- **Domain:** bighornthreads.com

## Folder Structure

```
functions/          # Pages Functions: form endpoints (api/), catalog page 1, agent-ready middleware
src/
├── assets/         # Images processed at build time
├── layouts/        # BaseLayout with SEO head, header, footer
├── components/     # Reusable UI components (Hero, CTA, etc.)
├── pages/          # Astro pages (each = a route)
│   └── blog/       # Blog index + individual posts
├── styles/         # global.css with Tailwind + custom properties
└── data/           # Static data (services, industries, blog posts)
public/
├── images/         # Product photos, hero images, team photos
├── robots.txt      # Crawl rules
├── _headers        # CF Pages cache headers
└── favicon.svg     # Site favicon
docs/               # Architecture, decisions, setup docs
spec/               # Original build plan (historical)
```

## Design

Colors, typography, components, and spacing are defined in `DESIGN.md` (source of truth). Don't restate them here.

## Key Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Deploy

Push to `master` → GitHub Actions builds and deploys to Cloudflare Pages.

## Coding Conventions

- Astro components use `.astro` extension
- TypeScript for data files
- 2-space indentation
- Descriptive component names (e.g., `HeroSection.astro`, not `Hero1.astro`)
- SEO: every page gets unique title, description, OG tags, and JSON-LD schema
- Images: WebP format, lazy loading below the fold, descriptive alt text

## Rules

- `spec/plan.md` is historical; check `docs/ARCHITECTURE.md` and `docs/DECISIONS.md` for how the site works now
- Every page must have unique meta tags — no shared titles
- JSON-LD LocalBusiness schema on every page
- Pages are pre-rendered HTML; server code lives only in `functions/`, and client scripts stay small (forms, tracking)
- Phone numbers use `tel:+17029048923` format (E.164)
- "A VP Promos brand" in footer (entity connection)
