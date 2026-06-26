import type { Product } from '@/types'
import { sampleReviews } from '@/data/catalog'
import { Rating } from '@/components/ui/Rating'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function Reviews({ product }: { product: Product }) {
  // Deterministic star distribution for the summary bars.
  const dist = [0.68, 0.2, 0.07, 0.03, 0.02]
  return (
    <section id="reviews" className="container-page border-t border-cream-300 py-14">
      <h2 className="text-2xl text-wine-900 md:text-3xl">Customer Reviews</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-[280px_1fr]">
        <div>
          <div className="flex items-end gap-3">
            <span className="font-display text-5xl text-wine-900">{product.rating.toFixed(1)}</span>
            <div className="pb-1">
              <Rating value={product.rating} size={16} />
              <p className="mt-1 text-xs text-wine-800/60">{product.reviewCount} reviews</p>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-1.5">
            {dist.map((pct, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-wine-800/70">
                <span className="w-3">{5 - i}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-cream-200">
                  <div className="h-full rounded-full bg-gold-500" style={{ width: `${pct * 100}%` }} />
                </div>
                <span className="w-8 text-right">{Math.round(pct * product.reviewCount)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col divide-y divide-cream-200">
          {sampleReviews.map((r) => (
            <article key={r.id} className={cn('flex flex-col gap-1.5 py-5 first:pt-0')}>
              <div className="flex items-center justify-between">
                <Rating value={r.rating} size={14} />
                {r.verified && <Badge variant="soft" size="xs">Verified Purchase</Badge>}
              </div>
              <h3 className="text-sm font-semibold text-wine-900">{r.title}</h3>
              <p className="text-sm leading-relaxed text-wine-800/80">{r.body}</p>
              <p className="mt-1 text-xs text-wine-800/50">{r.author} · {new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
