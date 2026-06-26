import { Link } from 'react-router-dom'
import { Trash2, ShoppingBag } from 'lucide-react'
import { useShop } from '@/store/shop'
import { formatINR } from '@/lib/utils'
import { Placeholder } from '@/components/ui/Placeholder'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { Button } from '@/components/ui/Button'
import { Price } from '@/components/ui/Price'
import { Seo } from '@/components/seo/Seo'

export default function Cart() {
  const { cart, cartTotal, removeLine, addToCart } = useShop()
  const shipping = 0
  const mrpTotal = cart.reduce((n, l) => n + l.variant.mrp * l.qty, 0)
  const savings = mrpTotal - cartTotal

  if (cart.length === 0) {
    return (
      <div className="container-page py-28 text-center">
        <Seo title="Your Bag — Zimonza" />
        <ShoppingBag size={48} className="mx-auto text-wine-300" />
        <h1 className="mt-4 text-3xl text-wine-900">Your bag is empty</h1>
        <p className="mt-2 text-sm text-wine-800/70">Discover handcrafted ethnic wear made for every celebration.</p>
        <Link to="/collections/saree" className="mt-6 inline-block"><Button size="lg">Continue Shopping</Button></Link>
      </div>
    )
  }

  return (
    <div className="container-page py-10">
      <Seo title={`Your Bag (${cart.length}) — Zimonza`} />
      <h1 className="text-3xl text-wine-900 md:text-4xl">Shopping Bag</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col divide-y divide-cream-200">
          {cart.map((line) => (
            <div key={line.variant.id} className="flex gap-4 py-5 first:pt-0">
              <Placeholder seed={line.product.imageSeeds[0]} category={line.product.category} className="w-24 shrink-0" />
              <div className="flex flex-1 flex-col gap-1">
                <Link to={`/products/${line.product.handle}`} className="text-sm font-medium text-wine-900 hover:text-wine-700">
                  {line.product.title}
                </Link>
                <p className="text-xs text-wine-800/60">{line.variant.color.name} · Size {line.variant.size}</p>
                <Price price={line.variant.price} mrp={line.variant.mrp} size="sm" />
                <div className="mt-auto flex items-center justify-between pt-2">
                  <QuantityStepper value={line.qty} onChange={(q) => addToCart(line.product, line.variant, q - line.qty)} />
                  <button onClick={() => removeLine(line.variant.id)} className="flex items-center gap-1 text-xs text-wine-700/70 hover:text-error">
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-lg border border-cream-300 bg-cream-100 p-6 lg:sticky lg:top-32">
          <h2 className="font-display text-xl text-wine-900">Order Summary</h2>
          <dl className="mt-4 flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between"><dt className="text-wine-800/70">Subtotal (MRP)</dt><dd className="text-wine-800/70 line-through">{formatINR(mrpTotal)}</dd></div>
            <div className="flex justify-between text-success"><dt>Discount</dt><dd>− {formatINR(savings)}</dd></div>
            <div className="flex justify-between"><dt className="text-wine-800/70">Shipping</dt><dd className="font-medium text-success">FREE</dd></div>
            <div className="mt-2 flex justify-between border-t border-cream-300 pt-3 text-base font-semibold text-wine-900">
              <dt>Total</dt><dd>{formatINR(cartTotal + shipping)}</dd>
            </div>
          </dl>
          <Button block size="lg" className="mt-5">Proceed to Checkout</Button>
          <Link to="/collections/saree" className="mt-3 block text-center text-sm text-wine-700 hover:underline">Continue shopping</Link>
        </aside>
      </div>
    </div>
  )
}
