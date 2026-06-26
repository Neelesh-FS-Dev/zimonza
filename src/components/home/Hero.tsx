import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { cn, seededRandom } from '@/lib/utils'
import { bannerImage } from '@/lib/images'

const slides = [
  { title: 'The Bridal Lehenga Edit', to: '/collections/lehenga-choli', seed: 0 },
  { title: 'Heritage Silk Sarees', to: '/collections/saree', seed: 1 },
  { title: 'Designer Ethnic Wear', to: '/collections/new-arrival', seed: 2 },
]

export function Hero() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000, stopOnInteraction: false })])
  const [selected, setSelected] = useState(0)

  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla])
  useEffect(() => {
    if (!embla) return
    onSelect()
    embla.on('select', onSelect)
  }, [embla, onSelect])

  return (
    <section className="relative" aria-label="Featured collections">
      <h1 className="sr-only">Zimonza — Premium Indian Ethnic Wear: Sarees, Lehengas & Sherwanis</h1>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((s, idx) => {
            const a = `hsl(${Math.floor(seededRandom(s.seed) * 50) + 330} 45% 28%)`
            const b = `hsl(${Math.floor(seededRandom(s.seed + 2) * 40) + 30} 55% 40%)`
            return (
              <div key={s.title} className="min-w-0 shrink-0 grow-0 basis-full">
                <Link
                  to={s.to}
                  aria-label={s.title}
                  className="relative block min-h-[58dvh] overflow-hidden md:min-h-[72dvh]"
                  style={{ background: `linear-gradient(115deg, ${a}, ${b})` }}
                >
                  <img
                    src={bannerImage(s.seed)}
                    alt={s.title}
                    /* First slide is the LCP element — load it eagerly, defer the rest. */
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
                    /* object-top keeps the model's face/head in frame instead of
                       center-cropping it away on tall mobile viewports. */
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
      <div className="bottom-safe absolute left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => embla?.scrollTo(i)}
            className={cn('h-2 rounded-full transition-all', selected === i ? 'w-7 bg-gold-400' : 'w-2 bg-cream-50/50')}
          />
        ))}
      </div>
    </section>
  )
}
