import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product } from '@/types'
import { cn } from '@/lib/utils'
import { ProductCard } from './ProductCard'

interface ProductRailProps {
  products: Product[]
  onQuickView?: (p: Product) => void
}

/** Horizontal, snap-scrolling product carousel (Embla) — used on home + PDP. */
export function ProductRail({ products, onQuickView }: ProductRailProps) {
  const [emblaRef, embla] = useEmblaCarousel({ align: 'start', dragFree: true, containScroll: 'trimSnaps' })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const onSelect = useCallback(() => {
    if (!embla) return
    setCanPrev(embla.canScrollPrev())
    setCanNext(embla.canScrollNext())
  }, [embla])

  useEffect(() => {
    if (!embla) return
    onSelect()
    embla.on('select', onSelect).on('reInit', onSelect)
  }, [embla, onSelect])

  const arrow = 'grid h-10 w-10 place-items-center rounded-full border border-cream-300 bg-cream-50 text-wine-800 transition-colors hover:bg-wine-700 hover:text-cream-50 disabled:opacity-30 disabled:hover:bg-cream-50 disabled:hover:text-wine-800'

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 md:gap-5">
          {products.map((p) => (
            <div
              key={p.id}
              className="min-w-0 shrink-0 grow-0 basis-[72%] sm:basis-[42%] md:basis-[31%] lg:basis-[23.5%]"
            >
              <ProductCard product={p} onQuickView={onQuickView} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex justify-center gap-2 md:absolute md:-top-14 md:right-0 md:mt-0">
        <button className={arrow} aria-label="Previous" disabled={!canPrev} onClick={() => embla?.scrollPrev()}>
          <ChevronLeft size={18} />
        </button>
        <button className={cn(arrow)} aria-label="Next" disabled={!canNext} onClick={() => embla?.scrollNext()}>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}
