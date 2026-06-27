import { cn, discountPct, formatINR } from '@/lib/utils'

interface PriceProps {
  price: number
  mrp?: number
  /** Prefix the price with "From " for variant ranges. */
  from?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: { price: 'text-sm', mrp: 'text-xs', pct: 'text-[11px]' },
  md: { price: 'text-base', mrp: 'text-sm', pct: 'text-xs' },
  lg: { price: 'text-2xl', mrp: 'text-base', pct: 'text-sm' },
}

export function Price({ price, mrp, from, size = 'md', className }: PriceProps) {
  const pct = mrp ? discountPct(price, mrp) : 0
  const s = sizeMap[size]
  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-0.5', className)}>
      <span className={cn('font-semibold text-cream-100', s.price)}>
        {from && <span className="font-normal text-cream-300/70">From </span>}
        {formatINR(price)}
      </span>
      {mrp && pct > 0 && (
        <>
          <span className={cn('text-cream-300/50 line-through', s.mrp)}>{formatINR(mrp)}</span>
          <span className={cn('font-semibold text-gold-400', s.pct)}>{pct}% Off</span>
        </>
      )}
    </div>
  )
}
