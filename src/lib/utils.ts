import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge Tailwind classes with conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format a number as Indian Rupees, e.g. 28650 -> "₹28,650". */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Discount percentage from MRP -> price, rounded. */
export function discountPct(price: number, mrp: number): number {
  if (!mrp || mrp <= price) return 0
  return Math.round(((mrp - price) / mrp) * 100)
}

/** Deterministic pseudo-random in [0,1) from a seed — avoids Math.random for stable UI. */
export function seededRandom(seed: number): number {
  const x = Math.sin(seed * 99991) * 10000
  return x - Math.floor(x)
}

/**
 * Whether a hex color (`#rgb` or `#rrggbb`) is light enough that overlaid white
 * content (e.g. a check mark) would be low-contrast. Uses perceived luminance.
 */
export function isLightColor(hex: string): boolean {
  let h = hex.replace('#', '')
  if (h.length === 3) h = h.split('').map((c) => c + c).join('')
  if (h.length !== 6) return false
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  // Rec. 601 perceived luminance, 0–255.
  const luminance = 0.299 * r + 0.587 * g + 0.114 * b
  return luminance > 150
}
