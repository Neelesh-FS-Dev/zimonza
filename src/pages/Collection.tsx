import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import type { FilterState, Product, SortKey } from '@/types'
import { CATEGORIES, SORT_OPTIONS, getProductsByCategory } from '@/data/catalog'
import { ProductCard } from '@/components/product/ProductCard'
import { ProductCardSkeleton } from '@/components/ui/Skeleton'
import { FilterSidebar } from '@/components/product/FilterSidebar'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Sheet } from '@/components/ui/Sheet'
import { Seo } from '@/components/seo/Seo'
import { useQuickView } from '@/hooks/useQuickView'

const EMPTY: FilterState = { colors: [], fabrics: [], sizes: [], works: [], priceMax: null }
const PAGE_SIZE = 12

function sortProducts(list: Product[], key: SortKey): Product[] {
  const arr = [...list]
  switch (key) {
    case 'price-asc': return arr.sort((a, b) => a.priceFrom - b.priceFrom)
    case 'price-desc': return arr.sort((a, b) => b.priceFrom - a.priceFrom)
    case 'az': return arr.sort((a, b) => a.title.localeCompare(b.title))
    case 'za': return arr.sort((a, b) => b.title.localeCompare(a.title))
    case 'best-selling': return arr.sort((a, b) => b.reviewCount - a.reviewCount)
    default: return arr
  }
}

export default function Collection() {
  const { handle = 'saree' } = useParams()
  const [searchParams] = useSearchParams()
  const { openQuickView, quickViewElement } = useQuickView()

  const meta = CATEGORIES[handle] ?? { label: handle, description: '' }
  const base = useMemo(() => getProductsByCategory(handle), [handle])
  const priceCap = useMemo(() => Math.max(1000, ...base.map((p) => p.priceFrom)) + 500, [base])

  const [filters, setFilters] = useState<FilterState>(EMPTY)
  const [sort, setSort] = useState<SortKey>('featured')
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [loading, setLoading] = useState(true)
  const [mobileFilters, setMobileFilters] = useState(false)

  // Prefill a filter from mega-menu query params (e.g. ?fabric=silk&color=Red).
  useEffect(() => {
    const next = { ...EMPTY }
    const color = searchParams.get('color')
    const fabric = searchParams.get('fabric')
    const work = searchParams.get('work')
    if (color) next.colors = [color]
    if (fabric) next.fabrics = [fabric.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())]
    if (work) next.works = [work.replace(/\b\w/g, (c) => c.toUpperCase())]
    setFilters(next)
  }, [searchParams, handle])

  // Simulated fetch latency → skeleton loaders (Phase 4 loading state).
  useEffect(() => {
    setLoading(true)
    setVisible(PAGE_SIZE)
    const t = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(t)
  }, [handle, filters, sort])

  const filtered = useMemo(() => {
    const out = base.filter((p) => {
      if (filters.priceMax != null && p.priceFrom > filters.priceMax) return false
      if (filters.colors.length && !p.colors.some((c) => filters.colors.includes(c.name))) return false
      if (filters.fabrics.length && !filters.fabrics.includes(p.fabric)) return false
      if (filters.works.length && !p.work.some((w) => filters.works.includes(w))) return false
      if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s))) return false
      return true
    })
    return sortProducts(out, sort)
  }, [base, filters, sort])

  const shown = filtered.slice(0, visible)

  const chips: { label: string; clear: () => void }[] = [
    ...filters.colors.map((c) => ({ label: c, clear: () => setFilters({ ...filters, colors: filters.colors.filter((x) => x !== c) }) })),
    ...filters.fabrics.map((f) => ({ label: f, clear: () => setFilters({ ...filters, fabrics: filters.fabrics.filter((x) => x !== f) }) })),
    ...filters.works.map((w) => ({ label: w, clear: () => setFilters({ ...filters, works: filters.works.filter((x) => x !== w) }) })),
    ...filters.sizes.map((s) => ({ label: s, clear: () => setFilters({ ...filters, sizes: filters.sizes.filter((x) => x !== s) }) })),
  ]

  return (
    <>
      <Seo title={`${meta.label} — Zimonza`} description={meta.description} />
      <div className="container-page py-6">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: meta.label }]} />
        <header className="mt-4 max-w-2xl">
          <h1 className="text-3xl text-cream-100 md:text-4xl">{meta.label}</h1>
          {meta.description && <p className="mt-2 text-sm text-cream-200/70">{meta.description}</p>}
        </header>
      </div>

      <div className="container-page grid gap-8 pb-16 lg:grid-cols-[260px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <FilterSidebar source={base} filters={filters} setFilters={setFilters} priceCap={priceCap} />
          </div>
        </aside>

        <section>
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-3 border-b border-night-700 pb-4">
            <p className="text-sm text-cream-200/70">
              <span className="font-semibold text-cream-100">{filtered.length}</span> results
            </p>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" className="lg:hidden" onClick={() => setMobileFilters(true)}>
                <SlidersHorizontal size={15} /> Filters
              </Button>
              <Select
                aria-label="Sort by"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                options={SORT_OPTIONS.map((o) => ({ value: o.key, label: o.label }))}
              />
            </div>
          </div>

          {/* Active filter chips */}
          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-4">
              {chips.map((c) => (
                <button
                  key={c.label}
                  onClick={c.clear}
                  className="inline-flex items-center gap-1.5 rounded-full bg-night-800 px-3 py-1 text-xs text-cream-200 hover:bg-night-700"
                >
                  {c.label} <X size={12} />
                </button>
              ))}
            </div>
          )}

          {/* Grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 pt-6 md:grid-cols-3 xl:grid-cols-4">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : shown.map((p) => <ProductCard key={p.id} product={p} onQuickView={openQuickView} />)}
          </div>

          {!loading && filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="font-display text-2xl text-cream-100">No products match these filters</p>
              <button onClick={() => setFilters(EMPTY)} className="mt-3 text-sm text-gold-300 underline">Clear all filters</button>
            </div>
          )}

          {!loading && visible < filtered.length && (
            <div className="mt-12 flex flex-col items-center gap-3">
              <p className="text-xs text-cream-200/60">Showing {shown.length} of {filtered.length}</p>
              <Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load more</Button>
            </div>
          )}
        </section>
      </div>

      {/* Mobile filter drawer */}
      <Sheet open={mobileFilters} onClose={() => setMobileFilters(false)} side="left" title="Filters">
        <div className="p-5">
          <FilterSidebar source={base} filters={filters} setFilters={setFilters} priceCap={priceCap} />
          <Button block className="mt-6" onClick={() => setMobileFilters(false)}>
            Show {filtered.length} results
          </Button>
        </div>
      </Sheet>

      {quickViewElement}
    </>
  )
}
