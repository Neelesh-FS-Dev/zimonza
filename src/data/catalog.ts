import type {
  ColorOption, Product, Review, SizeCode, SortKey, Testimonial, Variant,
} from '@/types'
import { discountPct, seededRandom } from '@/lib/utils'

/* ----------------------------------------------------------------------------
 * Facets (Phase 4 filter sidebar) — colors, fabrics, work techniques, sizes.
 * ------------------------------------------------------------------------- */
export const COLORS: ColorOption[] = [
  { name: 'Maroon', hex: '#7a1f3d' },
  { name: 'Rani Pink', hex: '#d6357a' },
  { name: 'Red', hex: '#c0392b' },
  { name: 'Teal', hex: '#1f7a7a' },
  { name: 'Bottle Green', hex: '#1f4d2e' },
  { name: 'Mustard', hex: '#d4a23a' },
  { name: 'Lavender', hex: '#b9a7d6' },
  { name: 'Black', hex: '#2a2a2a' },
  { name: 'Off White', hex: '#f3efe6' },
  { name: 'Champagne', hex: '#e6d4ad' },
  { name: 'Dark Purple', hex: '#4a2358' },
  { name: 'Sky Blue', hex: '#7db4d6' },
]

export const FABRICS = [
  'Silk', 'Organza', 'Georgette', 'Tissue', 'Net', 'Satin',
  'Vichitra Silk', 'Banarasi Silk', 'Tasar Silk', 'Crush', 'Cotton', 'Jacquard',
]

export const WORKS = [
  'Embroidery', 'Sequins', 'Beads', 'Zari', 'Mirror', 'Printed',
  'Thread Work', 'Stone Work', 'Weaving', 'Khatli',
]

export const SIZES: SizeCode[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Size', 'Unstitched']

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'relevant', label: 'Most relevant' },
  { key: 'best-selling', label: 'Best selling' },
  { key: 'az', label: 'Alphabetically, A–Z' },
  { key: 'za', label: 'Alphabetically, Z–A' },
  { key: 'price-asc', label: 'Price, low to high' },
  { key: 'price-desc', label: 'Price, high to low' },
  { key: 'date-old', label: 'Date, old to new' },
  { key: 'date-new', label: 'Date, new to old' },
]

export const CATEGORIES: Record<string, { label: string; noun: string; description: string }> = {
  'zimonza-exclusive': { label: 'Zimonza Exclusive', noun: 'Ensemble', description: 'Handpicked signature pieces, crafted exclusively for Zimonza.' },
  'new-arrival': { label: 'New Arrival', noun: 'Ensemble', description: 'The latest additions to our heritage collection.' },
  'bestseller': { label: 'Bestseller', noun: 'Ensemble', description: 'Most-loved designs, chosen by thousands of customers.' },
  'sherwani': { label: 'Sherwani', noun: 'Sherwani', description: 'Regal groom and occasion wear with intricate handwork.' },
  'saree': { label: 'Saree', noun: 'Saree', description: 'Crafted with intricate sequin and thread embroidery work for every occasion.' },
  'salwar-kameez': { label: 'Salwar Kameez', noun: 'Salwar Suit', description: 'Anarkali, Sharara and Palazzo silhouettes in flowing fabrics.' },
  'lehenga-choli': { label: 'Lehenga Choli', noun: 'Lehenga Choli Set', description: 'Wedding, bridal and party-wear lehengas with rich embellishment.' },
  'gown': { label: 'Gown', noun: 'Gown', description: 'Floor-length silhouettes for receptions and evenings.' },
  'co-ord-set': { label: 'Co-Ord Set', noun: 'Co-Ord Set', description: 'Effortlessly coordinated separates for the modern wardrobe.' },
}

const ADJECTIVES = [
  'Elegant', 'Stunning', 'Attractive', 'Premium', 'Royal', 'Designer',
  'Exquisite', 'Graceful', 'Opulent', 'Regal', 'Classic', 'Charming',
]

/* ----------------------------------------------------------------------------
 * Deterministic product generator — stable across renders, no live randomness.
 * ------------------------------------------------------------------------- */
function pick<T>(arr: T[], seed: number): T {
  return arr[Math.floor(seededRandom(seed) * arr.length) % arr.length]
}

function buildVariants(seed: number, colors: ColorOption[], sizes: SizeCode[], base: number, mrp: number): Variant[] {
  const variants: Variant[] = []
  colors.forEach((color, ci) => {
    sizes.forEach((size, si) => {
      const s = seed + ci * 7 + si * 13
      variants.push({
        id: `${seed}-${ci}-${si}`,
        color,
        size,
        price: base,
        mrp,
        inStock: seededRandom(s) > 0.18,
        sku: `ZMZ-${seed}${ci}${si}`,
      })
    })
  })
  return variants
}

function makeProduct(category: string, index: number): Product {
  const seed = (category.length * 1000) + index * 31 + 7
  const meta = CATEGORIES[category] ?? CATEGORIES.saree
  const fabric = pick(FABRICS, seed)
  const work = [pick(WORKS, seed + 1), pick(WORKS, seed + 5)].filter((v, i, a) => a.indexOf(v) === i)
  const adj = pick(ADJECTIVES, seed + 2)
  const colorCount = 1 + Math.floor(seededRandom(seed + 3) * 4)
  const colors = Array.from({ length: colorCount }, (_, i) => pick(COLORS, seed + 20 + i))
    .filter((c, i, a) => a.findIndex((x) => x.name === c.name) === i)
  const sizes: SizeCode[] = ['S', 'M', 'L', 'XL', 'Custom Size']

  const mrp = 6000 + Math.floor(seededRandom(seed + 4) * 24000)
  const pct = 0.55 + seededRandom(seed + 6) * 0.2 // 55–75% off
  const priceFrom = Math.round((mrp * (1 - pct)) / 100) * 100 + 99

  const badges: Product['badges'] = []
  if (category === 'zimonza-exclusive' || seededRandom(seed + 8) > 0.7) badges.push('Zimonza Exclusive')
  if (category === 'new-arrival' || seededRandom(seed + 9) > 0.85) badges.push('New Arrival')
  if (category === 'bestseller' || seededRandom(seed + 10) > 0.85) badges.push('Bestseller')
  badges.push('Sale')

  return {
    id: `${category}-${index}`,
    handle: `${category}-${adj.toLowerCase()}-${fabric.toLowerCase().replace(/\s+/g, '-')}-${index}`,
    title: `${adj} ${colors[0].name} ${fabric} ${work[0]} ${meta.noun}`,
    description:
      `Crafted with intricate ${work.join(' and ').toLowerCase()} work, this ${meta.noun.toLowerCase()} is woven from premium ${fabric.toLowerCase()}. ` +
      `A timeless silhouette that blends Indian heritage with modern elegance — perfect for weddings, festivals and celebrations.`,
    category,
    fabric,
    work,
    badges: badges.filter((b, i, a) => a.indexOf(b) === i),
    rating: Math.round((3.8 + seededRandom(seed + 11) * 1.2) * 10) / 10,
    reviewCount: 8 + Math.floor(seededRandom(seed + 12) * 240),
    priceFrom,
    mrpFrom: mrp,
    colors,
    sizes,
    variants: buildVariants(seed, colors, sizes, priceFrom, mrp),
    imageSeeds: Array.from({ length: 5 }, (_, i) => seed + i * 101),
  }
}

/** Full mock catalogue. */
export const products: Product[] = Object.keys(CATEGORIES).flatMap((cat) =>
  Array.from({ length: 24 }, (_, i) => makeProduct(cat, i)),
)

export function getProductsByCategory(category: string): Product[] {
  if (category === 'zimonza-exclusive')
    return products.filter((p) => p.badges.includes('Zimonza Exclusive'))
  if (category === 'new-arrival')
    return products.filter((p) => p.badges.includes('New Arrival'))
  if (category === 'bestseller')
    return products.filter((p) => p.badges.includes('Bestseller'))
  return products.filter((p) => p.category === category)
}

export function getProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle)
}

export function relatedProducts(p: Product, count = 4): Product[] {
  return products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, count)
}

export { discountPct }

/* ----------------------------------------------------------------------------
 * Testimonials + reviews (Phase 3 / Phase 5).
 * ------------------------------------------------------------------------- */
export const testimonials: Testimonial[] = [
  { id: 't1', name: 'Ananya Sharma', location: 'Mumbai, MH', rating: 5, seed: 41,
    quote: 'The lehenga fit perfectly and the embroidery is even richer in person. Got compliments all evening!' },
  { id: 't2', name: 'Priya Nair', location: 'Bengaluru, KA', rating: 5, seed: 77,
    quote: 'Fast 24-hour dispatch and the custom fitting was spot on. Will definitely order again for the wedding season.' },
  { id: 't3', name: 'Ritu Verma', location: 'Delhi, DL', rating: 4, seed: 123,
    quote: 'Beautiful saree, true to the photos. Easy exchange process made sizing stress-free.' },
]

export const sampleReviews: Review[] = [
  { id: 'r1', author: 'Sneha K.', rating: 5, date: '2026-05-18', verified: true,
    title: 'Absolutely stunning', body: 'The fabric quality is premium and the color is exactly as shown. Worth every rupee.' },
  { id: 'r2', author: 'Megha R.', rating: 4, date: '2026-04-29', verified: true,
    title: 'Lovely, slightly long', body: 'Gorgeous work. I opted for custom fitting and it came well-tailored, just needed a tiny hem.' },
  { id: 'r3', author: 'Kavya S.', rating: 5, date: '2026-04-02', verified: true,
    title: 'Perfect for the wedding', body: 'Dispatched within a day and arrived beautifully packaged. Highly recommend Zimonza.' },
]
