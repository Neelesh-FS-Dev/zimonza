import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '@/data/catalog'
import { ProductCard } from '@/components/product/ProductCard'
import { useQuickView } from '@/hooks/useQuickView'
import { Seo } from '@/components/seo/Seo'

export default function Search() {
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const { openQuickView, quickViewElement } = useQuickView()

  const results = useMemo(() => {
    const term = q.toLowerCase().trim()
    if (!term) return []
    return products.filter((p) =>
      [p.title, p.fabric, p.category, ...p.work].join(' ').toLowerCase().includes(term),
    )
  }, [q])

  return (
    <div className="container-page py-10">
      <Seo title={`Search: ${q} — Zimonza`} />
      <p className="eyebrow">Search results</p>
      <h1 className="mt-2 text-3xl text-cream-100 md:text-4xl">“{q}”</h1>
      <p className="mt-2 text-sm text-cream-200/70">{results.length} products found</p>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
        {results.map((p) => <ProductCard key={p.id} product={p} onQuickView={openQuickView} />)}
      </div>
      {results.length === 0 && q && (
        <p className="py-20 text-center text-cream-200/70">No matches. Try “saree”, “lehenga”, or “silk”.</p>
      )}
      {quickViewElement}
    </div>
  )
}
