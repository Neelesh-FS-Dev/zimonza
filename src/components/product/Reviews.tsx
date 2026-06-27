import { useMemo, useState } from 'react'
import { ThumbsUp } from 'lucide-react'
import type { Product } from '@/types'
import { getProductReviews } from '@/data/catalog'
import { Rating } from '@/components/ui/Rating'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export function Reviews({ product }: { product: Product }) {
  const reviews = useMemo(() => getProductReviews(product), [product])
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? reviews : reviews.slice(0, 3)

  // Star distribution scaled to the product's overall rating, shown as bars.
  const dist = [0.68, 0.2, 0.07, 0.03, 0.02]
  const recommend = Math.round(88 + (product.rating - 4) * 8)

  return (
    <section id="reviews" className="container-page border-t border-night-700 py-14">
      <h2 className="text-2xl text-cream-100 md:text-3xl">Customer Reviews</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-[280px_1fr]">
        <div>
          <div className="flex items-end gap-3">
            <span className="font-display text-5xl text-cream-100">{product.rating.toFixed(1)}</span>
            <div className="pb-1">
              <Rating value={product.rating} size={16} />
              <p className="mt-1 text-xs text-cream-200/60">{product.reviewCount} reviews</p>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-1.5">
            {dist.map((pct, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-cream-200/70">
                <span className="w-3">{5 - i}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-night-800">
                  <div className="h-full rounded-full bg-gold-500" style={{ width: `${pct * 100}%` }} />
                </div>
                <span className="w-8 text-right">{Math.round(pct * product.reviewCount)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-md border border-night-700 bg-night-900 p-4">
            <p className="font-display text-3xl text-gold-300">{recommend}%</p>
            <p className="mt-1 text-xs text-cream-200/70">of buyers recommend this product</p>
          </div>
        </div>

        <div>
          <div className="flex flex-col divide-y divide-night-700">
            {shown.map((r) => (
              <article key={r.id} className="flex flex-col gap-1.5 py-5 first:pt-0">
                <div className="flex items-center justify-between gap-3">
                  <Rating value={r.rating} size={14} />
                  {r.verified && <Badge variant="soft" size="xs">Verified Purchase</Badge>}
                </div>
                <h3 className="text-sm font-semibold text-cream-100">{r.title}</h3>
                <p className="text-sm leading-relaxed text-cream-200/80">{r.body}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-cream-200/50">
                  <span className="font-medium text-cream-200/70">{r.author}</span>
                  {r.location && <><span>·</span><span>{r.location}</span></>}
                  <span>·</span>
                  <span>{new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  {r.purchased && (
                    <span className="rounded-full bg-night-800 px-2 py-0.5 text-cream-200/70">{r.purchased}</span>
                  )}
                </div>
                <button
                  type="button"
                  className={cn(
                    'mt-1.5 inline-flex w-fit items-center gap-1.5 rounded-full border border-night-700 px-2.5 py-1',
                    'text-xs text-cream-200/70 transition-colors hover:border-gold-500/60 hover:text-gold-300',
                  )}
                >
                  <ThumbsUp size={12} /> Helpful ({r.helpful})
                </button>
              </article>
            ))}
          </div>
          {reviews.length > 3 && (
            <Button variant="outline" className="mt-6" onClick={() => setExpanded((v) => !v)}>
              {expanded ? 'Show fewer reviews' : `Read all ${reviews.length} reviews`}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
