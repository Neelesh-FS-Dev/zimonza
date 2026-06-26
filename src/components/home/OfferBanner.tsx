import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/Button'

function useCountdown() {
  // Counts down to the next midnight — a recurring "flash sale" feel.
  const [parts, setParts] = useState({ h: '00', m: '00', s: '00' })
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const end = new Date(now)
      end.setHours(24, 0, 0, 0)
      const diff = Math.max(0, end.getTime() - now.getTime())
      const h = Math.floor(diff / 3.6e6)
      const m = Math.floor((diff % 3.6e6) / 6e4)
      const s = Math.floor((diff % 6e4) / 1000)
      const p = (n: number) => String(n).padStart(2, '0')
      setParts({ h: p(h), m: p(m), s: p(s) })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return parts
}

export function OfferBanner() {
  const { h, m, s } = useCountdown()
  const Unit = ({ value, label }: { value: string; label: string }) => (
    <div className="flex flex-col items-center">
      <span className="grid min-w-12 place-items-center rounded-md bg-cream-50/15 px-2 py-2 font-display text-2xl tabular-nums text-cream-50 ring-1 ring-cream-50/20 backdrop-blur md:text-3xl">
        {value}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-widest text-cream-100/70">{label}</span>
    </div>
  )

  return (
    <section className="container-page py-6 md:py-10">
      <div className="relative overflow-hidden rounded-2xl bg-wine-900 px-6 py-10 text-cream-50 md:px-14 md:py-14">
        {/* Decorative gold glow */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-wine-500/30 blur-3xl" />
        <div className="relative flex flex-col items-center gap-7 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <span className="eyebrow text-gold-300">Limited time · Mid-Season Sale</span>
            <h2 className="mt-2 text-3xl text-cream-50 md:text-5xl">
              Up to <span className="text-gold-300">70% Off</span>
            </h2>
            <p className="mt-2 text-sm text-cream-100/80 md:text-base">
              Plus an extra 5% off on prepaid. Free shipping across India.
            </p>
          </div>
          <div className="flex flex-col items-center gap-5">
            <div className="flex items-center gap-2 md:gap-3">
              <Unit value={h} label="Hours" />
              <span className="font-display text-2xl text-gold-300">:</span>
              <Unit value={m} label="Mins" />
              <span className="font-display text-2xl text-gold-300">:</span>
              <Unit value={s} label="Secs" />
            </div>
            <Link to="/collections/zimonza-exclusive" className={cn(buttonVariants({ variant: 'gold', size: 'lg' }))}>
              Shop the Sale
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
