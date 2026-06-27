import type { FilterState, Product, SizeCode } from '@/types'
import { AccordionItem } from '@/components/ui/Accordion'
import { COLORS } from '@/data/catalog'
import { cn, formatINR } from '@/lib/utils'

interface FilterSidebarProps {
  source: Product[]
  filters: FilterState
  setFilters: (next: FilterState) => void
  priceCap: number
}

function toggle<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
}

function CheckRow({ label, count, checked, onChange }: { label: string; count: number; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-cream-200/85 hover:text-cream-100">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded-xs accent-wine-700"
      />
      <span className="flex-1">{label}</span>
      <span className="text-xs text-gold-300/50">{count}</span>
    </label>
  )
}

export function FilterSidebar({ source, filters, setFilters, priceCap }: FilterSidebarProps) {
  const fabrics = [...new Set(source.map((p) => p.fabric))].sort()
  const works = [...new Set(source.flatMap((p) => p.work))].sort()
  const sizes: SizeCode[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom Size', 'Unstitched']
  const usedColors = COLORS.filter((c) => source.some((p) => p.colors.some((pc) => pc.name === c.name)))
  const count = (pred: (p: Product) => boolean) => source.filter(pred).length

  const hasActive =
    filters.colors.length || filters.fabrics.length || filters.sizes.length || filters.works.length || filters.priceMax != null

  return (
    <div className="scroll-thin">
      <div className="flex items-center justify-between pb-3">
        <h3 className="font-display text-lg text-cream-100">Filters</h3>
        {hasActive && (
          <button
            onClick={() => setFilters({ colors: [], fabrics: [], sizes: [], works: [], priceMax: null })}
            className="text-xs font-medium text-gold-300 underline-offset-2 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <AccordionItem title="Price" defaultOpen>
        <div className="pt-1">
          <input
            type="range"
            min={1000}
            max={priceCap}
            step={500}
            value={filters.priceMax ?? priceCap}
            onChange={(e) => setFilters({ ...filters, priceMax: Number(e.target.value) })}
            className="w-full accent-wine-700"
          />
          <div className="mt-1 flex justify-between text-xs text-cream-200/70">
            <span>{formatINR(0)}</span>
            <span>Up to {formatINR(filters.priceMax ?? priceCap)}</span>
          </div>
        </div>
      </AccordionItem>

      <AccordionItem title={`Color${filters.colors.length ? ` (${filters.colors.length})` : ''}`} defaultOpen>
        <div className="flex flex-col gap-1 pt-1">
          {usedColors.map((c) => (
            <label key={c.name} className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-cream-200/85">
              <input
                type="checkbox"
                checked={filters.colors.includes(c.name)}
                onChange={() => setFilters({ ...filters, colors: toggle(filters.colors, c.name) })}
                className="h-4 w-4 accent-wine-700"
              />
              <span className="h-4 w-4 rounded-full ring-1 ring-white/15" style={{ backgroundColor: c.hex }} />
              <span className="flex-1">{c.name}</span>
              <span className="text-xs text-gold-300/50">{count((p) => p.colors.some((pc) => pc.name === c.name))}</span>
            </label>
          ))}
        </div>
      </AccordionItem>

      <AccordionItem title={`Fabric${filters.fabrics.length ? ` (${filters.fabrics.length})` : ''}`}>
        <div className="flex flex-col gap-0.5 pt-1">
          {fabrics.map((f) => (
            <CheckRow
              key={f}
              label={f}
              count={count((p) => p.fabric === f)}
              checked={filters.fabrics.includes(f)}
              onChange={() => setFilters({ ...filters, fabrics: toggle(filters.fabrics, f) })}
            />
          ))}
        </div>
      </AccordionItem>

      <AccordionItem title={`Size${filters.sizes.length ? ` (${filters.sizes.length})` : ''}`}>
        <div className="flex flex-wrap gap-2 pt-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setFilters({ ...filters, sizes: toggle(filters.sizes, s) })}
              className={cn(
                'rounded-sm border px-3 py-2 text-xs transition-colors',
                filters.sizes.includes(s) ? 'border-wine-700 bg-wine-700 text-cream-50' : 'border-night-700 text-cream-200 hover:border-wine-400',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </AccordionItem>

      <AccordionItem title={`Work${filters.works.length ? ` (${filters.works.length})` : ''}`}>
        <div className="flex flex-col gap-0.5 pt-1">
          {works.map((w) => (
            <CheckRow
              key={w}
              label={w}
              count={count((p) => p.work.includes(w))}
              checked={filters.works.includes(w)}
              onChange={() => setFilters({ ...filters, works: toggle(filters.works, w) })}
            />
          ))}
        </div>
      </AccordionItem>
    </div>
  )
}
