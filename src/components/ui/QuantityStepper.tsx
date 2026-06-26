import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuantityStepperProps {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  className?: string
}

export function QuantityStepper({ value, onChange, min = 1, max = 10, className }: QuantityStepperProps) {
  return (
    <div className={cn('inline-flex items-center rounded-sm border border-cream-300 bg-white', className)}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="grid h-11 w-11 place-items-center text-wine-800 disabled:opacity-30 hover:bg-cream-100"
      >
        <Minus size={15} />
      </button>
      <span className="w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="grid h-11 w-11 place-items-center text-wine-800 disabled:opacity-30 hover:bg-cream-100"
      >
        <Plus size={15} />
      </button>
    </div>
  )
}
