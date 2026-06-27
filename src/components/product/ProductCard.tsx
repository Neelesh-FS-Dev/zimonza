import { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Eye } from 'lucide-react'
import type { Product } from '@/types'
import { cn } from '@/lib/utils'
import { Placeholder } from '@/components/ui/Placeholder'
import { Badge } from '@/components/ui/Badge'
import { Price } from '@/components/ui/Price'
import { ColorSwatches } from '@/components/ui/ColorSwatches'
import { Rating } from '@/components/ui/Rating'
import { useShop } from '@/store/shop'
import { discountPct } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  onQuickView?: (p: Product) => void
  className?: string
}

/**
 * Reusable product card (Phase 4). Anatomy:
 * image (3:4) w/ alternate-on-hover + sale/discount badge + wishlist + quick-view,
 * exclusive badge, title, rating, price/MRP/%off, color swatches.
 */
function ProductCardImpl({ product, onQuickView, className }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useShop()
  const [activeColor, setActiveColor] = useState(product.colors[0]?.name)
  const wished = isWishlisted(product.id)
  const pct = discountPct(product.priceFrom, product.mrpFrom)
  const colorIndex = Math.max(0, product.colors.findIndex((c) => c.name === activeColor))
  const exclusive = product.badges.includes('Zimonza Exclusive')

  return (
    <article className={cn('group flex flex-col transition-transform duration-300 ease-[var(--ease-soft)] hover:-translate-y-1', className)}>
      <div className="relative overflow-hidden rounded-lg bg-night-900 shadow-sm ring-1 ring-night-700/60 transition-shadow duration-300 group-hover:shadow-card">
        <Link to={`/products/${product.handle}`} aria-label={product.title}>
          {/* Primary image */}
          <Placeholder
            seed={product.imageSeeds[colorIndex] ?? product.imageSeeds[0]}
            category={product.category}
            label="Zimonza"
            className="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-105"
          />
          {/* Alternate image revealed on hover */}
          <Placeholder
            seed={(product.imageSeeds[colorIndex] ?? 0) + 50}
            category={product.category}
            label="Zimonza"
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {pct > 0 && <Badge variant="sale">{pct}% Off</Badge>}
          {exclusive && <Badge variant="exclusive">Exclusive</Badge>}
          {product.badges.includes('Bestseller') && <Badge variant="bestseller">Bestseller</Badge>}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wished}
          className="absolute right-2.5 top-2.5 grid h-10 w-10 place-items-center rounded-full bg-night-950/90 text-cream-200 shadow-sm backdrop-blur transition-colors hover:bg-night-950"
        >
          <Heart size={17} className={cn(wished && 'fill-wine-700 text-gold-300')} />
        </button>

        {/* Quick view — slides up on hover */}
        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute inset-x-2.5 bottom-2.5 flex translate-y-3 items-center justify-center gap-2 rounded-sm bg-wine-900/92 py-2.5 text-xs font-semibold uppercase tracking-wide text-cream-50 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Eye size={15} /> Quick View
          </button>
        )}
      </div>

      {/* Meta */}
      <div className="mt-3 flex flex-col gap-1.5">
        {exclusive && <span className="eyebrow text-[10px]">Zimonza Exclusive</span>}
        <Link
          to={`/products/${product.handle}`}
          className="line-clamp-2 text-sm font-medium leading-snug text-cream-100 hover:text-gold-300"
        >
          {product.title}
        </Link>
        <Rating value={product.rating} count={product.reviewCount} />
        <Price price={product.priceFrom} mrp={product.mrpFrom} from size="sm" />
        {product.colors.length > 1 && (
          <ColorSwatches
            colors={product.colors}
            value={activeColor}
            onChange={setActiveColor}
            max={5}
            className="mt-0.5"
          />
        )}
      </div>
    </article>
  )
}

/**
 * Memoized: product/className/onQuickView are stable, so cards skip re-render when a
 * sibling's state changes (e.g. "Load more" on Collection, query change on Search).
 * Note: cards still re-render on wishlist/cart context changes — see audit report for
 * the recommended context split that eliminates that cascade.
 */
export const ProductCard = memo(ProductCardImpl)
