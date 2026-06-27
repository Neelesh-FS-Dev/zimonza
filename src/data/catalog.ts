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
  'Elegant', 'Stunning', 'Regal', 'Opulent', 'Graceful', 'Exquisite',
  'Timeless', 'Resplendent', 'Majestic', 'Ethereal', 'Handcrafted', 'Designer',
]

/** Decorative motifs woven into titles + descriptions for variety. */
const MOTIFS = [
  'Floral', 'Paisley', 'Peacock', 'Jaal', 'Mughal', 'Lotus',
  'Booti', 'Bel', 'Vine', 'Kalka', 'Chevron', 'Geometric',
]

/** Occasion tags — surfaced as chips and woven into copy. */
const OCCASIONS = [
  'Wedding', 'Reception', 'Sangeet', 'Mehendi', 'Engagement',
  'Festive', 'Cocktail', 'Haldi', 'Pooja', 'Day Party',
]

/** Category-specific silhouette flavour that becomes the noun phrase. */
const SILHOUETTES: Record<string, string[]> = {
  'lehenga-choli': ['Bridal Lehenga Choli', 'Flared Lehenga Choli', 'A-Line Lehenga Choli', 'Mermaid Lehenga Choli', 'Panelled Lehenga Choli'],
  saree: ['Saree', 'Ruffle Saree', 'Half-and-Half Saree', 'Pre-Draped Saree', 'Classic Saree'],
  'salwar-kameez': ['Anarkali Suit', 'Sharara Suit', 'Palazzo Suit', 'Straight-Cut Suit', 'Gharara Suit'],
  gown: ['A-Line Gown', 'Mermaid Gown', 'Cape Gown', 'Flared Gown'],
  sherwani: ['Sherwani', 'Indo-Western Sherwani', 'Jodhpuri Sherwani', 'Achkan Sherwani'],
  'co-ord-set': ['Co-Ord Set', 'Cropped Co-Ord Set', 'Draped Co-Ord Set'],
}

/* ---- Description + highlight copy fragments ---------------------------- */
const DESC_INTRO = [
  'Make an unforgettable entrance in this',
  'Turn every gaze your way in this',
  'Step into timeless grandeur with this',
  'Celebrate heritage and modern craft with this',
  'Designed for the moments that matter, this',
  'A future heirloom in the making, this',
  'Drape yourself in understated luxury with this',
  'Old-world romance meets a contemporary cut in this',
]

const DESC_CLOSE = [
  'Pair it with statement jewellery and heels to complete the look.',
  'Style it with a sleek bun and jhumkas for an effortless festive edit.',
  'A matching dupatta and free custom fitting make it a fuss-free choice for the big day.',
  'Lightweight lining keeps you comfortable from the ceremony to the after-party.',
  'A versatile piece you will reach for season after season.',
  'Finished with a flattering drape that photographs beautifully under any light.',
]

/* ---- Review pool — paired title/body/rating, varied tone ---------------- */
const REVIEW_POOL: { title: string; body: string; rating: number }[] = [
  { rating: 5, title: 'Absolutely stunning', body: 'The fabric quality is premium and the colour is exactly as shown. Worth every rupee and the handwork is even richer in person.' },
  { rating: 5, title: 'Perfect for the wedding', body: 'Dispatched within a day and arrived beautifully packaged. Got compliments all evening — highly recommend Zimonza.' },
  { rating: 5, title: 'Exceeded my expectations', body: 'I was nervous ordering online but the fit was spot on with custom sizing. The embroidery is delicate and looks expensive.' },
  { rating: 5, title: 'Bridal goals', body: 'Wore this for my sangeet and felt like royalty. The drape falls so well and it is surprisingly lightweight for all the work on it.' },
  { rating: 4, title: 'Lovely, slightly long', body: 'Gorgeous work and rich colour. I opted for custom fitting and it came well-tailored, just needed a tiny hem at the end.' },
  { rating: 5, title: 'True to the photos', body: 'Exactly like the pictures, no surprises. Packaging was premium and there was a sweet handwritten note inside.' },
  { rating: 4, title: 'Great value for money', body: 'For this price the quality is honestly hard to beat. Took off one star only because delivery took a day longer than promised.' },
  { rating: 5, title: 'My new favourite', body: 'Soft fabric, gorgeous fall and the colour is so flattering. Already planning to order another shade for my sister.' },
  { rating: 5, title: 'Felt like a celebrity', body: 'So many people asked where I bought it. The detailing near the border is exquisite and the lining is comfortable.' },
  { rating: 4, title: 'Beautiful but plan ahead', body: 'Stunning piece — just order a bit early if you need custom fitting for an event. The wait was completely worth it.' },
  { rating: 5, title: 'Worth every penny', body: 'Rich, regal and incredibly well finished. The sequins are securely stitched, nothing came off even after a full day of wear.' },
  { rating: 3, title: 'Pretty, colour slightly off', body: 'The work is lovely but the shade was a touch deeper than on screen. Customer support was helpful with my query though.' },
  { rating: 5, title: 'Flawless experience', body: 'From browsing to delivery everything was smooth. The outfit is a showstopper and the COD option made it stress-free.' },
  { rating: 5, title: 'Heritage at its finest', body: 'You can tell real craftsmanship went into this. The motifs are intricate and the fabric drapes like a dream.' },
  { rating: 4, title: 'Gorgeous, runs a size small', body: 'Beautiful outfit, would suggest sizing up if you are between sizes. The colour and work are absolutely top notch.' },
  { rating: 5, title: 'Loved it!', body: 'Comfortable, elegant and head-turning. Perfect for festive season and the quality feels far above the price.' },
  { rating: 5, title: 'Repeat customer', body: 'Third order from Zimonza and they never disappoint. Consistent quality, quick dispatch and gorgeous packaging every time.' },
  { rating: 4, title: 'Very happy overall', body: 'Lovely fabric and finishing. The dupatta is a little sheer but that is expected for the style — overall delighted.' },
  { rating: 5, title: 'Bridal party approved', body: 'Ordered for my engagement and my whole family loved it. The fit was perfect and it held up beautifully through the night.' },
  { rating: 2, title: 'Delivery delay', body: 'The product itself is nice, but it arrived later than the promised date which was stressful before my event.' },
  { rating: 5, title: 'Picture perfect', body: 'Photographs even better than it looks in person, and it looks amazing in person! The colour is rich and saturated.' },
  { rating: 4, title: 'Elegant and comfortable', body: 'Did not feel heavy despite all the embellishment. Wore it for hours with no discomfort. Would order again.' },
  { rating: 5, title: 'Best ethnic purchase', body: 'Hands down the best ethnic outfit I have bought online. The attention to detail near the neckline is remarkable.' },
  { rating: 5, title: 'Customisation was perfect', body: 'Gave my measurements and it fit like it was made for me — because it was. Smooth process, excellent result.' },
  { rating: 4, title: 'Rich colour, lovely work', body: 'The shade is deep and royal, exactly what I wanted for the reception. Knocked off a star for slightly stiff lining.' },
  { rating: 5, title: 'Compliments all night', body: 'Could not have asked for more. The drape, the shine, the comfort — everything came together beautifully.' },
  { rating: 5, title: 'Quality you can feel', body: 'The moment I unboxed it I knew it was special. Substantial fabric, neat stitching and zero loose threads.' },
  { rating: 3, title: 'Good, blouse needed alteration', body: 'The main piece is gorgeous but I had to get the blouse adjusted locally. Still a beautiful outfit for the price.' },
  { rating: 5, title: 'Dreamy', body: 'Felt ethereal wearing this for my mehendi. The pastel shade is so soft and the work shimmers gently. In love.' },
  { rating: 4, title: 'Solid choice for festivities', body: 'Wore it for Diwali and it was perfect — festive without being over the top. Comfortable and easy to move in.' },
]

const FIRST_NAMES = [
  'Ananya', 'Priya', 'Ritu', 'Sneha', 'Megha', 'Kavya', 'Aishwarya', 'Neha',
  'Pooja', 'Divya', 'Shruti', 'Tanvi', 'Isha', 'Nandini', 'Rhea', 'Sakshi',
  'Aditi', 'Meera', 'Lavanya', 'Swati', 'Harini', 'Bhavna', 'Rashmi', 'Trisha',
]
const LAST_INITIALS = ['S', 'K', 'R', 'M', 'P', 'V', 'N', 'D', 'G', 'B', 'J', 'C']
const CITIES = [
  'Mumbai, MH', 'Delhi, DL', 'Bengaluru, KA', 'Jaipur, RJ', 'Pune, MH',
  'Hyderabad, TS', 'Ahmedabad, GJ', 'Chennai, TN', 'Kolkata, WB', 'Lucknow, UP',
  'Surat, GJ', 'Indore, MP', 'Chandigarh, CH', 'Kochi, KL', 'Nagpur, MH',
]

const REFERENCE_DATE = '2026-06-20'
function isoDaysBefore(iso: string, days: number): string {
  const d = new Date(iso)
  d.setDate(d.getDate() - days)
  return d.toISOString().slice(0, 10)
}

/* ----------------------------------------------------------------------------
 * Deterministic product generator — stable across renders, no live randomness.
 * ------------------------------------------------------------------------- */
function pick<T>(arr: T[], seed: number): T {
  return arr[Math.floor(seededRandom(seed) * arr.length) % arr.length]
}

/** Pick `n` distinct items from `arr`, deterministically by seed. */
function pickN<T>(arr: T[], n: number, seed: number): T[] {
  const out: T[] = []
  const used = new Set<number>()
  for (let i = 0; out.length < Math.min(n, arr.length); i++) {
    let idx = Math.floor(seededRandom(seed + i * 13) * arr.length)
    let guard = 0
    while (used.has(idx) && guard < arr.length) { idx = (idx + 1) % arr.length; guard++ }
    used.add(idx)
    out.push(arr[idx])
  }
  return out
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

/** Composed, varied product description woven from data + copy fragments. */
function buildDescription(
  meta: { noun: string }, color: string, fabric: string, work: string[], motif: string, occasions: string[], seed: number,
): string {
  const noun = meta.noun.toLowerCase()
  const workPhrase = work.map((w) => w.toLowerCase()).join(' and ')
  const occ = occasions.slice(0, 2).join(' and ').toLowerCase()
  return [
    `${pick(DESC_INTRO, seed)} ${color.toLowerCase()} ${fabric.toLowerCase()} ${noun}.`,
    `Artisans finish it with ${motif.toLowerCase()} ${workPhrase} work that catches the light from every angle.`,
    `Cut for a flattering drape, it is ready for ${occ} and every celebration in between.`,
    pick(DESC_CLOSE, seed + 9),
  ].join(' ')
}

/** Category-aware specification rows for the product detail sheet. */
function buildDetails(
  category: string, fabric: string, work: string[], colors: ColorOption[], sku: string, seed: number,
): { label: string; value: string }[] {
  const included: Record<string, string> = {
    'lehenga-choli': 'Lehenga skirt, stitched blouse & dupatta',
    saree: 'Saree (5.5m) with unstitched blouse piece (0.8m)',
    'salwar-kameez': 'Kurta, bottom & dupatta',
    gown: 'Fully stitched gown',
    sherwani: 'Sherwani, inner kurta & churidar',
    'co-ord-set': 'Coordinated top & bottom',
    default: 'Outfit with matching accessories',
  }
  const length: Record<string, string> = {
    'lehenga-choli': 'Skirt 42 in · free-flow flare',
    saree: '5.5m saree + 0.8m blouse',
    'salwar-kameez': 'Kurta 46–52 in (style dependent)',
    gown: '54–58 in floor length',
    sherwani: 'Sherwani 44 in · churidar to fit',
    'co-ord-set': 'Top 24 in · bottom to fit',
    default: 'Standard length',
  }
  const lining = pick(['Soft cotton', 'Satin', 'Cotton-silk', 'Net (unlined)'], seed)
  const closure = pick(['Concealed back zip & hook', 'Side zip', 'Drawstring & hook', 'Front hook & eye'], seed + 1)
  const weight = (0.8 + seededRandom(seed + 2) * 1.7).toFixed(1)
  return [
    { label: 'Fabric', value: fabric },
    { label: 'Work', value: work.join(', ') },
    { label: 'Available Colours', value: colors.map((c) => c.name).join(', ') },
    { label: 'Includes', value: included[category] ?? included.default },
    { label: 'Length / Fit', value: length[category] ?? length.default },
    { label: 'Lining', value: lining },
    { label: 'Closure', value: closure },
    { label: 'Weight', value: `~${weight} kg` },
    { label: 'Stitching', value: 'Semi-stitched · free custom fitting' },
    { label: 'Wash Care', value: 'Dry clean only · do not bleach' },
    { label: 'SKU', value: sku },
    { label: 'Country of Origin', value: 'India' },
  ]
}

function makeProduct(category: string, index: number): Product {
  const seed = (category.length * 1000) + index * 31 + 7
  const meta = CATEGORIES[category] ?? CATEGORIES.saree
  const fabric = pick(FABRICS, seed)
  const work = [pick(WORKS, seed + 1), pick(WORKS, seed + 5)].filter((v, i, a) => a.indexOf(v) === i)
  const adj = pick(ADJECTIVES, seed + 2)
  const motif = pick(MOTIFS, seed + 14)
  const occasions = pickN(OCCASIONS, 3 + Math.floor(seededRandom(seed + 16) * 2), seed + 40)
  const colorCount = 1 + Math.floor(seededRandom(seed + 3) * 4)
  const colors = Array.from({ length: colorCount }, (_, i) => pick(COLORS, seed + 20 + i))
    .filter((c, i, a) => a.findIndex((x) => x.name === c.name) === i)
  const sizes: SizeCode[] = ['S', 'M', 'L', 'XL', 'Custom Size']
  const nounPhrase = pick(SILHOUETTES[category] ?? [meta.noun], seed + 17)

  const mrp = 6000 + Math.floor(seededRandom(seed + 4) * 24000)
  const pct = 0.55 + seededRandom(seed + 6) * 0.2 // 55–75% off
  const priceFrom = Math.round((mrp * (1 - pct)) / 100) * 100 + 99
  const sku = `ZMZ-${seed}00`

  const badges: Product['badges'] = []
  if (category === 'zimonza-exclusive' || seededRandom(seed + 8) > 0.7) badges.push('Zimonza Exclusive')
  if (category === 'new-arrival' || seededRandom(seed + 9) > 0.85) badges.push('New Arrival')
  if (category === 'bestseller' || seededRandom(seed + 10) > 0.85) badges.push('Bestseller')
  badges.push('Sale')

  // ~70% of titles carry an adjective; the rest lead with colour for variety.
  const lead = seededRandom(seed + 30) > 0.3 ? `${adj} ${colors[0].name}` : colors[0].name
  const ready = seededRandom(seed + 18) > 0.35

  return {
    id: `${category}-${index}`,
    seed,
    handle: `${category}-${adj.toLowerCase()}-${fabric.toLowerCase().replace(/\s+/g, '-')}-${index}`,
    title: `${lead} ${fabric} ${motif} ${nounPhrase}`,
    description: buildDescription(meta, colors[0].name, fabric, work, motif, occasions, seed),
    category,
    fabric,
    work,
    occasions,
    highlights: [
      `Hand-finished ${motif.toLowerCase()} ${work[0].toLowerCase()} detailing`,
      `Premium ${fabric.toLowerCase()} with a fluid, photogenic drape`,
      `Made for ${occasions.slice(0, 2).join(' & ').toLowerCase()}`,
      'Free custom fitting & easy 7-day exchange',
    ],
    details: buildDetails(category, fabric, work, colors, sku, seed),
    dispatch: ready ? 'Ready to ship · Dispatched in 24 hours' : 'Made to order · Ships in 5–7 days',
    soldCount: 50 + Math.floor(seededRandom(seed + 15) * 1900),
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
  { id: 't4', name: 'Aishwarya Menon', location: 'Kochi, KL', rating: 5, seed: 211,
    quote: 'I ordered my reception gown with custom measurements and it fit like a glove. The fabric feels so luxurious.' },
  { id: 't5', name: 'Pooja Agarwal', location: 'Jaipur, RJ', rating: 5, seed: 309,
    quote: 'Bought sherwanis for the whole groom’s side — consistent quality across every piece and they arrived early!' },
  { id: 't6', name: 'Divya Reddy', location: 'Hyderabad, TS', rating: 5, seed: 365,
    quote: 'The pastel anarkali was a dream for my mehendi. Lightweight, comfortable and the colour is exactly as shown.' },
  { id: 't7', name: 'Sakshi Gupta', location: 'Pune, MH', rating: 4, seed: 428,
    quote: 'Beautiful detailing and the COD option made it stress-free. Exchange for a bigger size was quick and easy.' },
  { id: 't8', name: 'Nandini Iyer', location: 'Chennai, TN', rating: 5, seed: 502,
    quote: 'Third order from Zimonza and they never disappoint. Premium packaging and a lovely handwritten note each time.' },
]

/**
 * Deterministic per-product reviews — each product surfaces a distinct set drawn
 * from the shared pool, with stable authors, cities, dates and helpful counts.
 */
export function getProductReviews(p: Product): Review[] {
  const count = 4 + Math.floor(seededRandom(p.seed + 31) * 4) // 4–7 shown
  const templates = pickN(REVIEW_POOL, count, p.seed + 60)
  return templates
    .map((tpl, i) => {
      const s = p.seed + i * 17
      const first = pick(FIRST_NAMES, s)
      const li = pick(LAST_INITIALS, s + 1)
      const daysAgo = 5 + Math.floor(seededRandom(s + 3) * 230)
      const size = pick(p.sizes, s + 4)
      const color = pick(p.colors, s + 5)
      return {
        id: `${p.id}-rev-${i}`,
        author: `${first} ${li}.`,
        location: pick(CITIES, s + 2),
        rating: tpl.rating,
        date: isoDaysBefore(REFERENCE_DATE, daysAgo),
        title: tpl.title,
        body: tpl.body,
        verified: seededRandom(s + 6) > 0.15,
        helpful: Math.floor(seededRandom(s + 7) * 48),
        purchased: `Size ${size} · ${color.name}`,
      }
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1)) // newest first
}
