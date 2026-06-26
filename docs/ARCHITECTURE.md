# Zimonza Recreation — Architecture & Deliverables

Reverse-engineering and recreation reference for the Zimonza storefront. Layout, spacing,
hierarchy, interactions and UX are preserved; **no proprietary assets, code, images, logos or
fonts are copied.** Placeholders + royalty-free fonts only.

---

## 1. Sitemap

```text
/                                 Home
/collections/:handle              Product Listing (saree, lehenga-choli, sherwani, salwar-kameez,
                                    gown, co-ord-set, zimonza-exclusive, new-arrival, bestseller)
/products/:handle                 Product Detail
/cart                             Shopping bag
/wishlist                         Saved items
/search?q=                        Search results
/account                          Login + dashboard
/account/orders                   Orders
/pages/:slug                      about · contact · shipping · returns · privacy · terms
                                    · size-guide · faq
/blog, /blog/:slug                Journal
*                                 404
```

Detected on the live site and modelled here: mega menus, filters, sorting, breadcrumbs,
pagination (load-more), quick view, recently viewed, related products, wishlist, announcement bars.

## 2. Navigation

- **Announcement bar** — auto-scrolling marquee (sale / free-shipping / prepaid / dispatch).
- **Desktop** — sticky header that compacts on scroll; hover-triggered 4-column mega menus with a
  featured promo tile (`Sherwani`, `Saree`, `Salwar Kameez`, `Lehenga Choli`).
- **Mobile** — slide-in drawer with accordion category groups.
- **Search** — top sheet with suggestions.
- Source of truth: `src/data/navigation.ts` (`announcements`, `mainNav`).

## 3. Homepage sections

Hero slider (autoplay) → Category grid (6 tiles) → Trust badges (24-hr dispatch / exchange / COD /
custom fitting) → Trending Lehenga rail → Exclusive Saree rail → Testimonials → Exclusive Edit rail
→ Brand story. Each uses scroll-reveal (`Reveal`) and the shared `SectionHeader`.

## 4. Product Listing (PLP)

- Breadcrumb, title + description, result count.
- Filter sidebar: **price** (range), **color** (swatch + count), **fabric**, **size**, **work** —
  collapsible accordions, active-filter chips, "Clear all". Mobile = drawer.
- Sort: 9 options (featured, relevant, best-selling, A–Z, Z–A, price ↑/↓, date old/new).
- Grid: 2 cols (mobile) → 3 (md) → 4 (xl). Skeleton loaders during fetch; load-more pagination.

### ProductCard anatomy

`image (3:4, alt-on-hover) · sale% + exclusive/bestseller badges · wishlist · quick-view ·
exclusive eyebrow · title · rating · price/MRP/%off · color swatches`

## 5. Product Detail (PDP)

Zoom gallery (thumbnail rail + cursor-tracked zoom) · badges · title · rating (anchors to reviews) ·
price/MRP/discount · color swatches · size selector + size guide · quantity stepper · add-to-bag ·
buy-now · wishlist · delivery/COD pincode checker · trust strip · accordions (description /
specifications / shipping & returns) · reviews (summary + distribution + list) · related rail ·
recently-viewed rail · scroll-activated sticky add-to-cart bar.

## 6. Component inventory

| Layer    | Components |
| -------- | ---------- |
| ui       | Button, Badge, Price, Rating, ColorSwatches, Skeleton (+ ProductCardSkeleton), QuantityStepper, Accordion, Sheet, Modal, Toaster, SectionHeader, Breadcrumb, Input, Select, Placeholder, Reveal |
| product  | ProductCard, ProductRail, QuickView, FilterSidebar, Gallery, Reviews |
| layout   | AnnouncementBar, Header (+ MegaMenu), MobileNav, Footer (+ Newsletter), Layout |
| seo      | Seo (React 19 head hoisting + JSON-LD) |

Variants are encoded with `class-variance-authority`; classes merged with `cn` (clsx + tailwind-merge).

## 7. Design system

Defined as Tailwind v4 `@theme` tokens in `src/index.css`.

- **Fonts** — `Playfair Display` (display/headings), `Inter` (body). Close-match, royalty-free.
- **Color** — `wine` 50–950 (primary), `gold` 50–900 (accent), `cream` 50–300 (neutral surfaces),
  semantic `success`/`warning`/`error`; Tailwind defaults retained for grays.
- **Radius** — xs 2 / sm 4 / md 8 / lg 12 / xl 16.
- **Elevation** — `shadow-card`, `shadow-pop`.
- **Motion** — `--ease-soft` cubic-bezier(.22,1,.36,1); durations 200–700ms; global
  `prefers-reduced-motion` override.
- **Layout** — `.container-page` (max 1440px, responsive padding); `.eyebrow`, `.shimmer`,
  `.marquee-track`, `no-scrollbar` utilities.

## 8. Responsive rules

| Breakpoint | Grid / behavior |
| ---------- | --------------- |
| 320–414    | 1–2 col grids, drawer nav, stacked PDP, top search sheet |
| 768 (md)   | 3-col product grids, 2-col PDP begins, inline trust badges |
| 1024 (lg)  | desktop nav + mega menu, persistent PLP sidebar |
| 1280 (xl)+ | 4-col grids, max container 1440px, larger type scale |

Rail basis scales 72% → 42% → 31% → 23.5% across the same stops.

## 9. Interactions

Hover image swap & scale, mega-menu fade/rise, drawer/modal spring slides, scroll-reveal,
sticky/compacting header, cursor-tracked PDP zoom, Embla carousels, toast notifications,
quantity steppers, IntersectionObserver sticky add-to-cart, marquee. All respect reduced-motion.

## 10. Performance

Route-level `lazy()` + `Suspense` code splitting (per-page chunks), Embla for lightweight carousels,
deterministic CSS-gradient placeholders (zero image payload), font `display=swap` + `preconnect`,
content-visibility-friendly sections. Production gzip: vendor ~106 kB, largest page chunk ~5 kB.

**Further prod work:** real `<img>` with `loading="lazy"`/`srcset`, `Cache-Control` on hashed assets,
prefetch on link hover, INP budget on filter interactions, image CDN.

## 11. Technology detection (target)

Live target = **Shopify** (`/cdn/shop/` assets, collection/product URL scheme), ₹ INR, region IN.
This recreation deliberately uses a custom React SPA + synthetic data instead of the Shopify
Storefront API; `src/data` is the seam where a real REST/GraphQL client would plug in.

## 12–13. Folder structure & component hierarchy

See README structure block. Tree:

```text
App → BrowserRouter → ShopProvider → Routes → Layout
  Layout: SkipLink · Header(AnnouncementBar, Nav, MegaMenu, Search, Mobile drawer, Cart/Wishlist)
          · <Outlet/> · Footer(Newsletter) · Toaster
  Home: Hero · CategoryGrid · TrustBadges · ProductRail×3 · Testimonials · BrandStory · QuickView
  Collection: Breadcrumb · FilterSidebar · Toolbar(Sort) · Grid(ProductCard|Skeleton) · QuickView
  Product: Gallery · Info(Swatches,Size,Qty,CTA,DeliveryChecker,Accordion) · Reviews · Rails · Sticky
```

## 14. API models

TypeScript interfaces in `src/types/index.ts`: `Product`, `Variant`, `ColorOption`, `Category`,
`MenuGroup`, `NavItem`, `Testimonial`, `Review`, `FilterState`, `SortKey`, `CartLine`. These mirror a
normalised Shopify storefront shape.

## 15. SEO

`Seo` component renders title, description, canonical, Open Graph, Twitter cards and JSON-LD via
React 19 head hoisting. PDP emits `Product` structured data (brand, aggregateRating, offers).
Per-route titles/descriptions set on every page. Breadcrumb component is schema-ready.

## 16. Accessibility

Semantic landmarks, skip-to-content link, focus-visible ring, ARIA on drawers/modals/accordions
(`aria-modal`, `aria-expanded`, `aria-pressed`, `aria-current`), ESC-to-close + scroll lock,
keyboard-operable controls, labelled icon buttons, reduced-motion support, WCAG-AA wine/cream contrast.

## 17. Production standards

React 19, Vite, TypeScript (strict, no-unused), Tailwind v4, React Router, Framer Motion, Embla,
lucide, cva — feature-first folders, reusable primitives, `cn`/format utilities, no duplicated card
or price logic. (Not wired in this scope: TanStack Query, RHF+Zod, Vitest/Playwright/Husky — these
slot in at the `src/data` and form boundaries.)

## 18. Checklists

**Performance:** ☑ code splitting ☑ lazy routes ☑ font swap/preconnect ☑ zero-payload placeholders
☐ real image srcset/lazy ☐ link prefetch ☐ image CDN ☐ Lighthouse pass.

**Accessibility:** ☑ landmarks ☑ skip link ☑ focus ring ☑ ARIA on overlays ☑ reduced motion
☐ full axe audit ☐ screen-reader pass.

**SEO:** ☑ per-route meta ☑ OG/Twitter ☑ Product JSON-LD ☐ sitemap.xml ☐ robots.txt ☐ Organization
& FAQ schema.

**Deployment:** ☑ `npm run build` green ☑ hashed assets ☐ SPA rewrite (`/* → /index.html`) ☐ CSP
headers ☐ analytics. Deploy as a static SPA (Vercel/Netlify/any static host) with a catch-all rewrite.
