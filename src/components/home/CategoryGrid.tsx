import { Link } from 'react-router-dom'
import { Placeholder } from '@/components/ui/Placeholder'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/ui/Reveal'

const categories = [
  { label: 'Sherwani', handle: 'sherwani', seed: 3 },
  { label: 'Lehenga Choli', handle: 'lehenga-choli', seed: 19 },
  { label: 'Saree', handle: 'saree', seed: 31 },
  { label: 'Gown', handle: 'gown', seed: 52 },
  { label: 'Salwar Kameez', handle: 'salwar-kameez', seed: 64 },
  { label: 'Co-Ord Set', handle: 'co-ord-set', seed: 77 },
]

export function CategoryGrid() {
  return (
    <section className="container-page py-14 md:py-20">
      <SectionHeader eyebrow="Shop by category" title="Find your occasion" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-6">
        {categories.map((c, i) => (
          <Reveal key={c.handle} delay={i * 0.05}>
            <Link to={`/collections/${c.handle}`} className="group block transition-transform duration-300 ease-[var(--ease-soft)] hover:-translate-y-1">
              <div className="overflow-hidden rounded-lg shadow-sm ring-1 ring-night-700/60 transition-shadow duration-300 group-hover:shadow-card">
                <Placeholder
                  seed={c.seed}
                  category={c.handle}
                  label={c.label}
                  aspect="aspect-[3/4]"
                  className="transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-center text-sm font-medium text-cream-100 group-hover:text-gold-300">
                {c.label}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
