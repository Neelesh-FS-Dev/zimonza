import { Link } from 'react-router-dom'
import { bannerImage } from '@/lib/images'
import { Reveal } from '@/components/ui/Reveal'

const panels = [
  { title: 'The Bridal Edit', to: '/collections/lehenga-choli', seed: 2 },
  { title: 'Celebration Sarees', to: '/collections/saree', seed: 3 },
]

/** Two-up clickable banner images. */
export function SplitBanner() {
  return (
    <section className="container-page py-4 md:py-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {panels.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <Link to={p.to} aria-label={p.title} className="group block overflow-hidden rounded-xl">
              <img
                src={bannerImage(p.seed)}
                alt={p.title}
                loading="lazy"
                className="h-72 w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-105 md:h-96"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
