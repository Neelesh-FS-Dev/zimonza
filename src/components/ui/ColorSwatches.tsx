import type { ColorOption } from '@/types'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

interface ColorSwatchesProps {
  colors: ColorOption[]
  value?: string
  onChange?: (name: string) => void
  size?: number
  max?: number
  className?: string
}

/** Circular color swatches (Phase 4/5). Interactive when onChange is provided. */
export function ColorSwatches({ colors, value, onChange, size = 18, max, className }: ColorSwatchesProps) {
  const shown = max ? colors.slice(0, max) : colors
  const overflow = max ? colors.length - max : 0
  const interactive = Boolean(onChange)

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      {shown.map((c) => {
        const active = value === c.name
        const Tag = interactive ? 'button' : 'span'
        return (
          <Tag
            key={c.name}
            type={interactive ? 'button' : undefined}
            onClick={interactive ? () => onChange!(c.name) : undefined}
            aria-label={c.name}
            aria-pressed={interactive ? active : undefined}
            title={c.name}
            className={cn(
              'grid place-items-center rounded-full ring-1 ring-black/10 transition-transform',
              interactive && 'cursor-pointer hover:scale-110',
              active && 'ring-2 ring-wine-700 ring-offset-2 ring-offset-cream-50',
            )}
            style={{ width: size, height: size, backgroundColor: c.hex }}
          >
            {active && <Check size={size * 0.55} className="text-white drop-shadow" />}
          </Tag>
        )
      })}
      {overflow > 0 && <span className="text-xs text-wine-700/70">+{overflow}</span>}
    </div>
  )
}
