import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { ethnicImage } from '@/lib/images'
import { Reveal } from '@/components/ui/Reveal'

const panels = [
  { eyebrow: 'For the bride', title: 'The Bridal Edit', sub: 'Heirloom lehengas & sarees', to: '/collections/lehenga-choli', category: 'lehenga-choli', seed: 1 },
  { eyebrow: 'Festive ready', title: 'Celebration Sarees', sub: 'Silk, organza & tissue weaves', to: '/collections/saree', category: 'saree', seed: 4 },
]

/** Two-up editorial banners — a modern storefront staple. */
export function SplitBanner() {
  return (
    <section className="container-page py-4 md:py-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {panels.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <Link to={p.to} className="group relative block overflow-hidden rounded-xl">
              <img
                src={ethnicImage(p.seed, p.category)}
                alt={p.title}
                loading="lazy"
                className={cn(
                  'h-72 w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-105 md:h-96',
                )}
              />
              <div className="absolute inset-0 bg-linear-to-t from-wine-950/85 via-wine-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <span className="eyebrow text-gold-300">{p.eyebrow}</span>
                <h3 className="mt-1 font-display text-2xl text-cream-50 md:text-3xl">{p.title}</h3>
                <p className="mt-1 text-sm text-cream-100/80">{p.sub}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-cream-50 underline-offset-4 group-hover:underline">
                  Explore <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
