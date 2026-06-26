import { useRef, useState } from 'react'
import { cn, seededRandom } from '@/lib/utils'
import { ethnicImage } from '@/lib/images'

/** Product gallery with thumbnail rail + hover-to-zoom main image (Phase 5). */
export function Gallery({ seeds, title, category }: { seeds: number[]; title: string; category?: string }) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const ref = useRef<HTMLDivElement>(null)

  const gradient = (seed: number) => {
    const palette = ['#7a1f3d', '#9e2f55', '#b8862b', '#5f1a31', '#1f4d2e', '#4a2358', '#1f7a7a', '#d4a23a']
    const a = palette[Math.floor(seededRandom(seed) * palette.length)]
    const b = palette[Math.floor(seededRandom(seed + 3) * palette.length)]
    return `linear-gradient(${Math.floor(seededRandom(seed + 1) * 360)}deg, ${a}, ${b})`
  }

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    setPos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 })
  }

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto md:flex-col md:overflow-visible no-scrollbar">
        {seeds.map((seed, i) => (
          <button
            key={i}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            className={cn(
              'aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-sm ring-1 transition md:w-20',
              active === i ? 'ring-2 ring-wine-700' : 'ring-cream-300 hover:ring-wine-400',
            )}
            style={{ background: gradient(seed) }}
          >
            <img src={ethnicImage(seed, category)} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div
        ref={ref}
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMove}
        className="relative aspect-[3/4] flex-1 cursor-zoom-in overflow-hidden rounded-md"
        style={{ background: gradient(seeds[active]) }}
        role="img"
        aria-label={title}
      >
        <img
          src={ethnicImage(seeds[active], category)}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300"
          style={{ transform: zoom ? 'scale(1.9)' : 'scale(1)', transformOrigin: `${pos.x}% ${pos.y}%` }}
        />
      </div>
    </div>
  )
}
