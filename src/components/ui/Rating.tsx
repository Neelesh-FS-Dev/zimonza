import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingProps {
  value: number
  count?: number
  size?: number
  className?: string
}

export function Rating({ value, count, size = 14, className }: RatingProps) {
  return (
    <div className={cn('flex items-center gap-1.5', className)} aria-label={`Rated ${value} out of 5`}>
      <div className="flex items-center" style={{ gap: 1 }}>
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.max(0, Math.min(1, value - i))
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <Star size={size} className="absolute inset-0 text-gold-300" />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star size={size} className="text-gold-500 fill-gold-500" />
              </span>
            </span>
          )
        })}
      </div>
      {count != null && <span className="text-xs text-gold-300/70">({count})</span>}
    </div>
  )
}
