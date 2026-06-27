import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'
import type { Product } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Placeholder } from '@/components/ui/Placeholder'
import { Price } from '@/components/ui/Price'
import { Rating } from '@/components/ui/Rating'
import { ColorSwatches } from '@/components/ui/ColorSwatches'
import { Button } from '@/components/ui/Button'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { Badge } from '@/components/ui/Badge'
import { useShop } from '@/store/shop'
import { cn } from '@/lib/utils'

export function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addToCart } = useShop()
  const [color, setColor] = useState(product?.colors[0]?.name)
  const [size, setSize] = useState(product?.sizes[2])
  const [qty, setQty] = useState(1)

  if (!product) return null

  const variant = product.variants.find((v) => v.color.name === color && v.size === size) ?? product.variants[0]

  return (
    <Modal open={Boolean(product)} onClose={onClose} label={product.title}>
      <div className="grid gap-0 md:grid-cols-2">
        <Placeholder seed={product.imageSeeds[0]} category={product.category} aspect="aspect-[3/4] md:aspect-auto md:h-full" rounded="rounded-none" />
        <div className="flex flex-col gap-4 p-6">
          {product.badges.includes('Zimonza Exclusive') && <Badge variant="exclusive" className="w-fit">Zimonza Exclusive</Badge>}
          <h2 className="text-2xl text-cream-100">{product.title}</h2>
          <Rating value={product.rating} count={product.reviewCount} />
          <Price price={variant.price} mrp={variant.mrp} size="lg" />
          <p className="line-clamp-2 text-sm leading-relaxed text-cream-200/70">{product.description}</p>
          <span className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-cream-200">
            <Zap size={14} className="text-gold-300" /> {product.dispatch}
          </span>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cream-200/70">Color: {color}</p>
            <ColorSwatches colors={product.colors} value={color} onChange={setColor} size={24} />
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cream-200/70">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    'rounded-sm border px-3 py-2 text-xs font-medium transition-colors',
                    size === s ? 'border-wine-700 bg-wine-700 text-cream-50' : 'border-night-700 text-cream-200 hover:border-wine-400',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 flex items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} />
            <Button block onClick={() => { addToCart(product, variant, qty); onClose() }} disabled={!variant.inStock}>
              {variant.inStock ? 'Add to Bag' : 'Notify Me'}
            </Button>
          </div>

          <Link to={`/products/${product.handle}`} onClick={onClose} className="text-sm text-gold-300 underline-offset-4 hover:underline">
            View full details →
          </Link>
        </div>
      </div>
    </Modal>
  )
}
