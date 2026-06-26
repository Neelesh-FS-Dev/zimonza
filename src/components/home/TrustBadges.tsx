import { Truck, RefreshCw, BadgeIndianRupee, Scissors } from 'lucide-react'

const items = [
  { Icon: Truck, title: '24-Hour Dispatch', sub: 'On ready-to-ship styles' },
  { Icon: RefreshCw, title: 'Easy Exchange', sub: 'Hassle-free 7-day returns' },
  { Icon: BadgeIndianRupee, title: 'Cash on Delivery', sub: 'Available across India' },
  { Icon: Scissors, title: 'Custom Fitting', sub: 'Tailored to your measurements' },
]

export function TrustBadges() {
  return (
    <section className="border-y border-cream-300 bg-cream-100">
      <div className="container-page grid grid-cols-2 gap-6 py-8 md:grid-cols-4 md:gap-4">
        {items.map(({ Icon, title, sub }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-wine-700/10 text-wine-700">
              <Icon size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold text-wine-900">{title}</p>
              <p className="text-xs text-wine-800/60">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
