import { Camera } from 'lucide-react'
import { ethnicImage } from '@/lib/images'
import { SectionHeader } from '@/components/ui/SectionHeader'

const categories = ['saree', 'lehenga-choli', 'salwar-kameez', 'saree', 'lehenga-choli', 'sherwani']

/** UGC / social proof gallery — "shop the look" hover overlay. */
export function InstagramGallery() {
  return (
    <section className="container-page py-14 md:py-20">
      <SectionHeader eyebrow="@zimonza" title="Styled by our community" subtitle="Tag #ZimonzaMoments to be featured." />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6 md:gap-3">
        {categories.map((cat, i) => (
          <a
            key={i}
            href="#"
            aria-label="View on Instagram"
            className="group relative block aspect-square overflow-hidden rounded-md"
          >
            <img
              src={ethnicImage(i * 13 + 5, cat)}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-110"
            />
            <div className="absolute inset-0 grid place-items-center bg-wine-950/0 transition-colors duration-300 group-hover:bg-wine-950/45">
              <Camera size={22} className="text-cream-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
