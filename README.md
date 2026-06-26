# Zimonza — Frontend Recreation

A production-grade **React 19 + Vite + TypeScript + Tailwind v4** recreation of the Zimonza
ethnic-wear storefront, built for educational/architecture purposes.

> **No proprietary assets are used.** Imagery is sourced from **Wikimedia Commons** (free-licensed
> Indian ethnic-wear photography), selected deterministically by seed, with a brand gradient as the
> load/error fallback. The logo is a plain text wordmark, fonts are royalty-free Google Fonts, and
> all product data is synthetic. Layout, spacing, hierarchy, interactions and UX are preserved;
> brand assets are not. Not affiliated with Zimonza.

## Tech stack

| Concern        | Choice                                            |
| -------------- | ------------------------------------------------- |
| Framework      | React 19 (native `<title>`/`<meta>` hoisting)     |
| Build          | Vite 8                                            |
| Language       | TypeScript (bundler resolution, `@/*` alias)      |
| Styling        | Tailwind CSS v4 (CSS-first `@theme`)              |
| Routing        | React Router (lazy routes + Suspense)             |
| Animation      | Framer Motion                                     |
| Carousel       | Embla Carousel (+ autoplay)                       |
| Icons          | lucide-react                                      |
| Variants       | class-variance-authority + tailwind-merge         |
| State          | React Context (cart, wishlist, toasts) + localStorage |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # serve the build
npm run lint     # oxlint
```

## Implemented pages

- **Home** — hero slider, category grid, trust badges, product rails, testimonials, brand story
- **Collection (PLP)** — breadcrumb, filter sidebar (price/color/fabric/size/work), 9-way sort,
  responsive 2/3/4-col grid, skeleton loaders, active-filter chips, load-more, mobile filter drawer
- **Product (PDP)** — zoom gallery, color/size variants, quantity, delivery checker, accordions,
  reviews, related + recently-viewed rails, sticky add-to-cart bar, Product JSON-LD
- **Cart, Wishlist, Search, Account, Static pages (about/FAQ/policies), 404**

All product cards support image hover, sale/exclusive/bestseller badges, wishlist, quick-view modal
and color swatches.

## Project structure

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full sitemap, component hierarchy,
design system, responsive rules, API models, and production checklists (the 18-phase deliverables).

```text
src/
  components/   ui/ (primitives)  layout/  product/  home/  seo/
  pages/        Home, Collection, Product, Cart, Wishlist, Search, Account, StaticPage, NotFound
  data/         navigation.ts, catalog.ts (synthetic catalogue + facets)
  store/        shop.tsx (cart + wishlist + toasts)
  hooks/        useQuickView, useRecentlyViewed
  lib/          utils.ts (cn, formatINR, discountPct, seededRandom)
  types/        domain models
  index.css     Tailwind v4 theme (design tokens)
```
