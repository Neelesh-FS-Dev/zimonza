import { Link } from 'react-router-dom'
import { bannerImage } from '@/lib/images'

/** Full-width clickable promo banner image. */
export function OfferBanner() {
  return (
    <section className="container-page py-6 md:py-10">
      <Link
        to="/collections/zimonza-exclusive"
        aria-label="Shop the Mid-Season Sale"
        className="group block overflow-hidden rounded-2xl"
      >
        <img
          src={bannerImage(3)}
          alt="Mid-Season Sale"
          loading="lazy"
          className="h-56 w-full object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-105 md:h-80"
        />
      </Link>
    </section>
  )
}
