import { useEffect, useState } from 'react'
import type { Product } from '@/types'
import { products } from '@/data/catalog'

const KEY = 'zmz:recently-viewed'

function read(): string[] {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[] } catch { return [] }
}

/** Records the current product handle and returns the previously-viewed list. */
export function useRecentlyViewed(currentHandle?: string): Product[] {
  const [handles, setHandles] = useState<string[]>(read)

  useEffect(() => {
    if (!currentHandle) return
    const prev = read().filter((h) => h !== currentHandle)
    const next = [currentHandle, ...prev].slice(0, 12)
    localStorage.setItem(KEY, JSON.stringify(next))
    setHandles(read().filter((h) => h !== currentHandle))
  }, [currentHandle])

  return handles
    .filter((h) => h !== currentHandle)
    .map((h) => products.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p))
}
