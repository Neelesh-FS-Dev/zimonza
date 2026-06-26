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
