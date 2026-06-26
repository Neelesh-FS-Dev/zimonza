/* ----------------------------------------------------------------------------
 * Image sourcing — local ethnic-wear photography bundled from src/assets.
 * Vite import.meta.glob handles arbitrary filenames (spaces, emoji) and returns
 * hashed, build-optimised URLs. Images are selected deterministically by seed
 * so every slot is stable; categories narrow the pool to the right garment.
 * Wide promo images are routed to a separate banner pool (hero / banners).
 * The UI keeps a gradient fallback (see Placeholder) for any load error.
 * ------------------------------------------------------------------------- */

const modules = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

// Landscape promo / banner artwork — used for hero & full-width banners only.
const BANNER_RE = /designer wear|laam|discovery platform|ethnic wear for women|shop in jaipur|banner|hero/i
// Clearly non-apparel — dropped entirely.
const EXCLUDE_RE = /cozy|living[ _-]?room|minimalist/i

const all = Object.entries(modules).sort(([a], [b]) => a.localeCompare(b))

// Product imagery = everything except banners and excluded files.
const productEntries = all.filter(([p]) => !BANNER_RE.test(p) && !EXCLUDE_RE.test(p))
const bannerEntries = all.filter(([p]) => BANNER_RE.test(p))

const urlsMatching = (re: RegExp): string[] =>
  productEntries.filter(([path]) => re.test(path)).map(([, url]) => url)

/** Every apparel image — the default / fallback pool. */
const ALL = productEntries.map(([, url]) => url)
/** Wide banner images (fall back to product imagery if none supplied). */
const BANNERS = bannerEntries.length ? bannerEntries.map(([, url]) => url) : ALL

const SAREE = urlsMatching(/saree|sari|half[ _-]?saree|diva|tripti|burgandy|choco/i)
const LEHENGA = urlsMatching(/leh?[ae]?nga|langha|peacock/i)
const GOWN = urlsMatching(/gown/i)
const SHERWANI = urlsMatching(/sherwani|couple|groom|reception|royal[ _-]?dark[ _-]?blue/i)

const pool = (list: string[]) => (list.length ? list : ALL)

const POOLS: Record<string, string[]> = {
  saree: pool(SAREE),
  'zimonza-exclusive': pool(SAREE),
  'new-arrival': pool([...SAREE, ...LEHENGA]),
  bestseller: pool([...SAREE, ...LEHENGA]),
  'lehenga-choli': pool(LEHENGA),
  'salwar-kameez': pool([...GOWN, ...SAREE]),
  gown: pool([...GOWN, ...LEHENGA]),
  'co-ord-set': pool([...GOWN, ...SAREE]),
  sherwani: pool(SHERWANI),
}

/**
 * Deterministic ethnic-wear (portrait product) image for a slot. `category`
 * narrows the pool so lehenga pages show lehengas, saree pages show sarees, etc.
 */
export function ethnicImage(seed: number, category?: string): string {
  const list = (category && POOLS[category]) || ALL
  if (!list.length) return ''
  return list[Math.abs(Math.round(seed)) % list.length]
}

/** Deterministic wide banner image (hero, split banners, offer strip). */
export function bannerImage(seed: number): string {
  if (!BANNERS.length) return ''
  return BANNERS[Math.abs(Math.round(seed)) % BANNERS.length]
}
