import { Quote } from 'lucide-react'
import { testimonials } from '@/data/catalog'
import { Placeholder } from '@/components/ui/Placeholder'
import { Rating } from '@/components/ui/Rating'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Reveal } from '@/components/ui/Reveal'

export function Testimonials() {
  return (
    <section className="container-page py-14 md:py-20">
      <SectionHeader eyebrow="Loved by thousands" title="What our customers say" />
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-lg border border-night-700 bg-night-950 p-6 shadow-card">
              <Quote size={28} className="text-gold-400" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-cream-100/85">“{t.quote}”</blockquote>
              <Rating value={t.rating} className="mt-4" />
              <figcaption className="mt-4 flex items-center gap-3 border-t border-night-700 pt-4">
                <Placeholder seed={t.seed} aspect="aspect-square" rounded="rounded-full" label="" className="h-11 w-11" />
                <div>
                  <p className="text-sm font-semibold text-cream-100">{t.name}</p>
                  <p className="text-xs text-cream-200/60">{t.location} · Verified Buyer</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
