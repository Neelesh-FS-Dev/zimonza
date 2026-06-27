import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Truck, ShieldCheck, RefreshCw, MapPin, Check, Zap, Flame } from 'lucide-react'
import { getProduct, relatedProducts } from '@/data/catalog'
import { cn, formatINR } from '@/lib/utils'
import { ethnicImage } from '@/lib/images'
import { useShop } from '@/store/shop'
import { useQuickView } from '@/hooks/useQuickView'
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed'
import { Gallery } from '@/components/product/Gallery'
import { Reviews } from '@/components/product/Reviews'
import { ProductRail } from '@/components/product/ProductRail'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Badge } from '@/components/ui/Badge'
import { Price } from '@/components/ui/Price'
import { Rating } from '@/components/ui/Rating'
import { ColorSwatches } from '@/components/ui/ColorSwatches'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { Button } from '@/components/ui/Button'
import { AccordionItem } from '@/components/ui/Accordion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Input } from '@/components/ui/Input'
import { Seo } from '@/components/seo/Seo'

function DeliveryChecker() {
  const [pin, setPin] = useState('')
  const [eta, setEta] = useState<string | null>(null)
  const check = () => {
    if (!/^\d{6}$/.test(pin)) { setEta('Please enter a valid 6-digit pincode'); return }
    const days = 3 + (Number(pin[5]) % 4)
    const d = new Date('2026-06-25'); d.setDate(d.getDate() + days)
    setEta(`Delivers by ${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · Free shipping · COD available`)
  }
  return (
    <div className="rounded-md border border-night-700 bg-night-900 p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-cream-100">
        <MapPin size={16} className="text-gold-300" /> Check delivery & COD
      </p>
      <div className="mt-3 flex gap-2">
        <Input
          inputMode="numeric"
          maxLength={6}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
          placeholder="Enter pincode"
        />
        <Button variant="outline" onClick={check}>Check</Button>
      </div>
      {eta && <p className="mt-2.5 text-xs text-cream-200/80">{eta}</p>}
    </div>
  )
}

export default function Product() {
  const { handle } = useParams()
  const product = getProduct(handle ?? '')
  const { addToCart, isWishlisted, toggleWishlist } = useShop()
  const { openQuickView, quickViewElement } = useQuickView()
  const recentlyViewed = useRecentlyViewed(handle)

  const [color, setColor] = useState(product?.colors[0]?.name)
  const [size, setSize] = useState(product?.sizes[2])
  const [qty, setQty] = useState(1)
  const [showSticky, setShowSticky] = useState(false)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting), { threshold: 0 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [handle])

  if (!product) {
    return (
      <div className="container-page py-32 text-center">
        <h1 className="text-3xl text-cream-100">Product not found</h1>
        <Link to="/collections/saree" className="mt-4 inline-block text-gold-300 underline">Browse the collection →</Link>
      </div>
    )
  }

  const variant =
    product.variants.find((v) => v.color.name === color && v.size === size) ?? product.variants[0]
  const wished = isWishlisted(product.id)
  const related = relatedProducts(product, 8)

  const handleAdd = () => addToCart(product, variant, qty)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    brand: { '@type': 'Brand', name: 'Zimonza' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.reviewCount },
    offers: {
      '@type': 'Offer', priceCurrency: 'INR', price: variant.price,
      availability: variant.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }

  return (
    <>
      <Seo title={`${product.title} — Zimonza`} description={product.description} type="product" jsonLd={jsonLd} />

      <div className="container-page py-6">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: product.category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), href: `/collections/${product.category}` },
            { label: product.title },
          ]}
        />
      </div>

      <div className="container-page grid gap-10 pb-12 lg:grid-cols-2">
        <Gallery seeds={product.imageSeeds} title={product.title} category={product.category} />

        {/* Info column */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-1.5">
            {product.badges.includes('Zimonza Exclusive') && <Badge variant="exclusive">Zimonza Exclusive</Badge>}
            {product.badges.includes('Bestseller') && <Badge variant="bestseller">Bestseller</Badge>}
          </div>
          <h1 className="text-3xl text-cream-100 md:text-4xl">{product.title}</h1>
          <a href="#reviews" className="w-fit">
            <Rating value={product.rating} count={product.reviewCount} />
          </a>
          <Price price={variant.price} mrp={variant.mrp} size="lg" />
          <p className="text-xs text-success">Inclusive of all taxes · Additional 5% off on prepaid</p>

          {/* Fulfilment + social proof */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-cream-200">
              <Zap size={14} className="text-gold-300" /> {product.dispatch}
            </span>
            <span className="inline-flex items-center gap-1.5 text-cream-200/70">
              <Flame size={14} className="text-wine-400" /> {product.soldCount.toLocaleString('en-IN')}+ sold
            </span>
          </div>

          {/* Highlights */}
          <ul className="flex flex-col gap-1.5">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-cream-200/85">
                <Check size={16} className="mt-0.5 shrink-0 text-gold-300" /> {h}
              </li>
            ))}
          </ul>

          {/* Occasions */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-cream-200/60">Perfect for</span>
            {product.occasions.map((o) => (
              <span key={o} className="rounded-full border border-night-700 bg-night-900 px-2.5 py-1 text-xs text-cream-200">
                {o}
              </span>
            ))}
          </div>

          {/* Color */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-cream-200/70">Color: <span className="text-cream-100">{color}</span></p>
            <ColorSwatches colors={product.colors} value={color} onChange={setColor} size={26} />
          </div>

          {/* Size */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-cream-200/70">Select Size</p>
              <Link to="/pages/size-guide" className="text-xs text-gold-300 underline-offset-2 hover:underline">Size guide</Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    'min-w-12 rounded-sm border px-3 py-2.5 text-xs font-medium transition-colors',
                    size === s ? 'border-wine-700 bg-wine-700 text-cream-50' : 'border-night-700 text-cream-200 hover:border-wine-400',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty + actions */}
          <div ref={ctaRef} className="flex flex-col gap-3 pt-1">
            <div className="flex items-center gap-3">
              <QuantityStepper value={qty} onChange={setQty} />
              <Button block size="lg" onClick={handleAdd} disabled={!variant.inStock}>
                {variant.inStock ? 'Add to Bag' : 'Notify Me'}
              </Button>
              <Button
                variant="secondary"
                size="icon"
                aria-label="Add to wishlist"
                aria-pressed={wished}
                onClick={() => toggleWishlist(product.id)}
                className="h-13 w-13 shrink-0"
              >
                <Heart size={20} className={cn(wished && 'fill-wine-700 text-gold-300')} />
              </Button>
            </div>
            <Button variant="gold" size="lg" onClick={handleAdd} disabled={!variant.inStock}>
              Buy It Now
            </Button>
          </div>

          <DeliveryChecker />

          {/* Trust strip */}
          <div className="grid grid-cols-3 gap-3 border-y border-night-700 py-4 text-center">
            {[[Truck, '24-Hr Dispatch'], [RefreshCw, 'Easy Exchange'], [ShieldCheck, 'Secure Checkout']].map(([Icon, label], i) => {
              const I = Icon as typeof Truck
              return (
                <div key={i} className="flex flex-col items-center gap-1.5 text-xs text-cream-200/70">
                  <I size={20} className="text-gold-300" />
                  {label as string}
                </div>
              )
            })}
          </div>

          {/* Accordions */}
          <div>
            <AccordionItem title="Description" defaultOpen>
              {product.description}
            </AccordionItem>
            <AccordionItem title="Specifications">
              <dl className="grid grid-cols-1 gap-y-2 sm:grid-cols-2">
                {product.details.map(({ label, value }) => (
                  <div key={label} className="contents">
                    <dt className="text-cream-200/60">{label}</dt>
                    <dd className="font-medium text-cream-100">{label === 'SKU' ? variant.sku : value}</dd>
                  </div>
                ))}
              </dl>
            </AccordionItem>
            <AccordionItem title="Shipping & Returns">
              Free shipping across India with dispatch within 24 hours on ready-to-ship styles.
              Easy 7-day exchange. Cash on Delivery available. Custom-fitted orders are made to
              measure and are non-returnable.
            </AccordionItem>
          </div>
        </div>
      </div>

      <Reviews product={product} />

      <section className="container-page py-14">
        <SectionHeader eyebrow="You may also like" title="Related Products" align="left" viewAllHref={`/collections/${product.category}`} />
        <ProductRail products={related} onQuickView={openQuickView} />
      </section>

      {recentlyViewed.length > 0 && (
        <section className="container-page pb-16">
          <SectionHeader eyebrow="Continue browsing" title="Recently Viewed" align="left" />
          <ProductRail products={recentlyViewed} onQuickView={openQuickView} />
        </section>
      )}

      {/* Sticky add-to-cart bar */}
      <AnimatePresence>
        {showSticky && variant.inStock && (
          <motion.div
            initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-night-700 bg-night-950/95 backdrop-blur"
          >
            <div className="container-page flex items-center justify-between gap-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={ethnicImage(product.imageSeeds[0], product.category)}
                  alt=""
                  className="hidden h-12 w-10 shrink-0 rounded-sm object-cover sm:block"
                  style={{ background: 'linear-gradient(135deg,#7a1f3d,#b8862b)' }}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-cream-100">{product.title}</p>
                  <p className="text-sm font-semibold text-cream-100">{formatINR(variant.price)}</p>
                </div>
              </div>
              <Button onClick={handleAdd} className="shrink-0">Add to Bag</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {quickViewElement}
    </>
  )
}
