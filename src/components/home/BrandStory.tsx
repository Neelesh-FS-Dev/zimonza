import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Placeholder } from '@/components/ui/Placeholder'
import { buttonVariants } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

export function BrandStory() {
  return (
    <section className="container-page py-14 md:py-20">
      <div className="grid items-center gap-10 rounded-xl bg-wine-800 p-6 text-cream-50 md:grid-cols-2 md:p-12">
        <Reveal>
          <span className="eyebrow text-gold-300">Our story</span>
          <h2 className="mt-3 text-3xl text-cream-50 md:text-4xl">Where heritage meets modern elegance</h2>
          <p className="mt-4 text-cream-100/80">
            Zimonza was born from a love of India's textile traditions — the weaves of Banaras, the
            mirror-work of Kutch, the fine zari of the south. Every piece is crafted by skilled
            artisans and finished with a contemporary eye, so you wear heritage that feels entirely
            today.
          </p>
          <ul className="mt-6 grid grid-cols-3 gap-4 text-center">
            {[['50k+', 'Happy customers'], ['1,200+', 'Designs'], ['4.8★', 'Avg. rating']].map(([n, l]) => (
              <li key={l}>
                <p className="font-display text-2xl text-gold-300">{n}</p>
                <p className="text-xs text-cream-100/70">{l}</p>
              </li>
            ))}
          </ul>
          <Link to="/pages/about" className={cn(buttonVariants({ variant: 'gold' }), 'mt-7')}>
            Discover Zimonza
          </Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-3">
            <Placeholder seed={201} label="Atelier" aspect="aspect-[3/4]" />
            <Placeholder seed={202} label="Craft" aspect="aspect-[3/4]" className="mt-8" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
