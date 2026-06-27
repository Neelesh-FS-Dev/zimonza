import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useShop } from '@/store/shop'
import { products } from '@/data/catalog'
import { ProductCard } from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'
import { useQuickView } from '@/hooks/useQuickView'
import { Seo } from '@/components/seo/Seo'

export default function Wishlist() {
  const { wishlist } = useShop()
  const { openQuickView, quickViewElement } = useQuickView()
  const items = products.filter((p) => wishlist.has(p.id))

  return (
    <div className="container-page py-10">
      <Seo title="Wishlist — Zimonza" />
      <h1 className="text-3xl text-cream-100 md:text-4xl">My Wishlist</h1>
      {items.length === 0 ? (
        <div className="py-24 text-center">
          <Heart size={48} className="mx-auto text-wine-300" />
          <p className="mt-4 text-sm text-cream-200/70">Your wishlist is empty. Tap the heart on any product to save it here.</p>
          <Link to="/collections/lehenga-choli" className="mt-6 inline-block"><Button>Explore Collections</Button></Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
          {items.map((p) => <ProductCard key={p.id} product={p} onQuickView={openQuickView} />)}
        </div>
      )}
      {quickViewElement}
    </div>
  )
}
