import { useCallback, useState } from 'react'
import type { Product } from '@/types'
import { QuickView } from '@/components/product/QuickView'

/** Shared quick-view controller: returns an opener + the portal element to render once. */
export function useQuickView() {
  const [product, setProduct] = useState<Product | null>(null)
  const open = useCallback((p: Product) => setProduct(p), [])
  const close = useCallback(() => setProduct(null), [])
  // `key` remounts the modal per product so variant/qty selections reset.
  const element = <QuickView key={product?.id ?? 'none'} product={product} onClose={close} />
  return { openQuickView: open, quickViewElement: element }
}
