/* ----------------------------------------------------------------------------
 * Domain models — mirror a typical Shopify storefront data shape, normalised.
 * (Phase 14: API models.) Placeholder media only; no proprietary assets.
 * ------------------------------------------------------------------------- */

export type ID = string

/** A single selectable color, rendered as a circular swatch. */
export interface ColorOption {
  name: string
  /** CSS color used for the placeholder swatch. */
  hex: string
}

export type SizeCode =
  | 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Custom Size' | 'Unstitched'

export interface Variant {
  id: ID
  color: ColorOption
  size: SizeCode
  price: number
  /** Original / maximum retail price for the strike-through. */
  mrp: number
  inStock: boolean
  sku: string
}

export type ProductBadge = 'Zimonza Exclusive' | 'New Arrival' | 'Bestseller' | 'Sale'

export interface Product {
  id: ID
  /** Deterministic generator seed — stable source for derived data (reviews, etc.). */
  seed: number
  handle: string
  title: string
  description: string
  /** Category handle, e.g. "saree", "lehenga-choli". */
  category: string
  fabric: string
  work: string[]
  /** Occasions the piece suits — rendered as quick-glance chips. */
  occasions: string[]
  /** 3–5 short selling points shown as a bulleted highlight list. */
  highlights: string[]
  /** Rich specification rows for the product detail sheet. */
  details: { label: string; value: string }[]
  /** Fulfilment promise, e.g. "Ready to ship · Dispatched in 24 hours". */
  dispatch: string
  /** Social-proof count of units sold (rounded). */
  soldCount: number
  badges: ProductBadge[]
  rating: number
  reviewCount: number
  /** Lowest current price across variants (the "From ₹…" value). */
  priceFrom: number
  mrpFrom: number
  colors: ColorOption[]
  sizes: SizeCode[]
  variants: Variant[]
  /** Placeholder gradient seeds — one per gallery image. */
  imageSeeds: number[]
}

export interface Category {
  id: ID
  label: string
  handle: string
  /** Mega-menu column groups. */
  groups?: MenuGroup[]
  featured?: { label: string; handle: string }
}

export interface MenuGroup {
  heading: string
  items: { label: string; handle: string }[]
}

export interface NavItem {
  label: string
  handle: string
  highlight?: boolean
  megaMenu?: MenuGroup[]
}

export interface Testimonial {
  id: ID
  name: string
  location: string
  rating: number
  quote: string
  seed: number
}

export interface Review {
  id: ID
  author: string
  /** City the reviewer is from, e.g. "Jaipur, RJ". */
  location?: string
  rating: number
  date: string
  title: string
  body: string
  verified: boolean
  /** "Helpful" upvotes — social proof on each review. */
  helpful: number
  /** Variant the reviewer bought, e.g. "Size M · Maroon". */
  purchased?: string
}

export interface FilterState {
  colors: string[]
  fabrics: string[]
  sizes: SizeCode[]
  works: string[]
  priceMax: number | null
}

export type SortKey =
  | 'featured'
  | 'relevant'
  | 'best-selling'
  | 'az'
  | 'za'
  | 'price-asc'
  | 'price-desc'
  | 'date-old'
  | 'date-new'

export interface CartLine {
  product: Product
  variant: Variant
  qty: number
}
