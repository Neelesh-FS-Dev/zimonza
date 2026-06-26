import { announcements } from '@/data/navigation'

/** Top announcement bar — auto-scrolling marquee (Phase 2). */
export function AnnouncementBar() {
  const items = [...announcements, ...announcements]
  return (
    <div className="bg-wine-900 text-cream-100">
      <div className="relative flex overflow-hidden">
        <div className="marquee-track flex shrink-0 items-center whitespace-nowrap py-2">
          {items.map((text, i) => (
            <span key={i} className="mx-8 text-xs font-medium tracking-wide">
              <span className="mr-2 text-gold-400">✦</span>
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
