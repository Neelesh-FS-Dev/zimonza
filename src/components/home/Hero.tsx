import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { cn, seededRandom } from '@/lib/utils'
import { ethnicImage } from '@/lib/images'
import { buttonVariants } from '@/components/ui/Button'

const slides = [
  { eyebrow: 'Mid-Season Sale', title: 'The Bridal Lehenga Edit', sub: 'Up to 70% off handcrafted wedding wear.', cta: 'Shop Lehengas', to: '/collections/lehenga-choli', category: 'lehenga-choli', seed: 1 },
  { eyebrow: 'Zimonza Exclusive', title: 'Heritage Silk Sarees', sub: 'Woven elegance for every celebration.', cta: 'Shop Sarees', to: '/collections/saree', category: 'saree', seed: 3 },
  { eyebrow: 'New Arrival', title: 'The Groom Collection', sub: 'Regal sherwanis with intricate handwork.', cta: 'Shop Sherwani', to: '/collections/sherwani', category: 'sherwani', seed: 2 },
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
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {slides.map((s) => {
            const a = `hsl(${Math.floor(seededRandom(s.seed) * 50) + 330} 45% 28%)`
            const b = `hsl(${Math.floor(seededRandom(s.seed + 2) * 40) + 30} 55% 40%)`
            return (
              <div key={s.title} className="min-w-0 shrink-0 grow-0 basis-full">
                <div
                  className="relative flex min-h-[58vh] items-center overflow-hidden md:min-h-[72vh]"
                  style={{ background: `linear-gradient(115deg, ${a}, ${b})` }}
                >
                  {/* Photographic backdrop with a wine wash for text legibility */}
                  <img
                    src={ethnicImage(s.seed, s.category)}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover object-top opacity-55"
                  />
                  <div className="absolute inset-0 bg-linear-to-r from-wine-950/80 via-wine-950/45 to-transparent" />
                  <div className="container-page relative">
                    <div className="max-w-xl text-cream-50">
                      <span className="eyebrow text-gold-300">{s.eyebrow}</span>
                      <h1 className="mt-3 text-4xl leading-[1.05] text-cream-50 sm:text-5xl md:text-6xl">{s.title}</h1>
                      <p className="mt-4 max-w-md text-base text-cream-100/85 md:text-lg">{s.sub}</p>
                      <Link to={s.to} className={cn(buttonVariants({ size: 'lg', variant: 'gold' }), 'mt-7')}>
                        {s.cta}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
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
