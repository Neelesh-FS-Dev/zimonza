import { Hero } from '@/components/home/Hero'
import { CategoryGrid } from '@/components/home/CategoryGrid'
import { TrustBadges } from '@/components/home/TrustBadges'
import { Testimonials } from '@/components/home/Testimonials'
import { BrandStory } from '@/components/home/BrandStory'
import { OfferBanner } from '@/components/home/OfferBanner'
import { SplitBanner } from '@/components/home/SplitBanner'
import { InstagramGallery } from '@/components/home/InstagramGallery'
import { ProductRail } from '@/components/product/ProductRail'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useQuickView } from '@/hooks/useQuickView'
import { getProductsByCategory } from '@/data/catalog'
import { Seo } from '@/components/seo/Seo'

export default function Home() {
  const { openQuickView, quickViewElement } = useQuickView()

  const lehengas = getProductsByCategory('lehenga-choli').slice(0, 8)
  const sarees = getProductsByCategory('saree').slice(0, 8)
  const exclusive = getProductsByCategory('zimonza-exclusive').slice(0, 8)

  return (
    <>
      <Seo
        title="Zimonza — Premium Indian Ethnic Wear | Sarees, Lehengas & Sherwanis"
        description="Shop handcrafted sarees, lehenga choli, sherwanis and gowns. Up to 70% off, 24-hour dispatch, free shipping across India."
      />
      <Hero />
      <TrustBadges />
      <CategoryGrid />

      <section className="container-page py-14 md:py-20">
        <SectionHeader eyebrow="Watch & Buy" title="Trending Lehenga Choli" viewAllHref="/collections/lehenga-choli" align="left" />
        <ProductRail products={lehengas} onQuickView={openQuickView} />
      </section>

      <SplitBanner />

      <section className="bg-night-900 py-14 md:py-20">
        <div className="container-page">
          <SectionHeader eyebrow="Zimonza Exclusive" title="Signature Sarees" viewAllHref="/collections/saree" align="left" />
          <ProductRail products={sarees} onQuickView={openQuickView} />
        </div>
      </section>

      <OfferBanner />

      <section className="container-page pb-4 md:pb-8">
        <SectionHeader eyebrow="Handpicked" title="The Exclusive Edit" viewAllHref="/collections/zimonza-exclusive" align="left" />
        <ProductRail products={exclusive} onQuickView={openQuickView} />
      </section>

      <Testimonials />
      <BrandStory />
      <InstagramGallery />
      {quickViewElement}
    </>
  )
}
