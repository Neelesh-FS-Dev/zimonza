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
  handle: string
  title: string
  description: string
  /** Category handle, e.g. "saree", "lehenga-choli". */
  category: string
  fabric: string
  work: string[]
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
  rating: number
  date: string
  title: string
  body: string
  verified: boolean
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
