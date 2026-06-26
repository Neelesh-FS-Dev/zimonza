import { useEffect, useMemo, useState } from 'react'
import type { Product } from '@/types'
import { products } from '@/data/catalog'

const KEY = 'zmz:recently-viewed'

function read(): string[] {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[] } catch { return [] }
}

// O(1) handle → product lookup, built once for the whole catalog.
const byHandle = new Map(products.map((p) => [p.handle, p]))

/** Records the current product handle and returns the previously-viewed list. */
export function useRecentlyViewed(currentHandle?: string): Product[] {
  const [handles, setHandles] = useState<string[]>(read)

  useEffect(() => {
    if (!currentHandle) return
    const next = [currentHandle, ...read().filter((h) => h !== currentHandle)].slice(0, 12)
    localStorage.setItem(KEY, JSON.stringify(next))
    setHandles(next) // reuse the computed list — no second localStorage read
  }, [currentHandle])

  // Memoized so unrelated Product-page re-renders (color/qty) don't re-resolve the list.
  return useMemo(
    () =>
      handles
        .filter((h) => h !== currentHandle)
        .map((h) => byHandle.get(h))
        .filter((p): p is Product => Boolean(p)),
    [handles, currentHandle],
  )
}
