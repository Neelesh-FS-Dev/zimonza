import type { ColorOption } from '@/types'
import { cn, isLightColor } from '@/lib/utils'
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
export function ColorSwatches({ colors, value, onChange, size = 20, max, className }: ColorSwatchesProps) {
  const shown = max ? colors.slice(0, max) : colors
  const overflow = max ? colors.length - max : 0
  const interactive = Boolean(onChange)

  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      {shown.map((c) => {
        const active = value === c.name
        const light = isLightColor(c.hex)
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
              'grid place-items-center rounded-full ring-1 ring-white/15 transition-transform',
              interactive && 'cursor-pointer hover:scale-110',
              active && 'ring-2 ring-gold-400 ring-offset-2 ring-offset-night-950',
            )}
            style={{ width: size, height: size, backgroundColor: c.hex }}
          >
            {active && (
              <Check
                size={size * 0.55}
                className={cn('drop-shadow', light ? 'text-wine-900' : 'text-white')}
              />
            )}
          </Tag>
        )
      })}
      {overflow > 0 && <span className="text-xs text-gold-300/70">+{overflow}</span>}
    </div>
  )
}
