import { forwardRef, type InputHTMLAttributes, type SelectHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'h-11 w-full rounded-sm border border-cream-300 bg-white px-3.5 text-sm text-wine-900',
        'placeholder:text-wine-800/40 focus:border-wine-600 focus:outline-none focus:ring-2 focus:ring-wine-600/25',
        className,
      )}
      {...props}
    />
  ),
)
Input.displayName = 'Input'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[]
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, ...props }, ref) => (
    <div className="relative inline-flex">
      <select
        ref={ref}
        className={cn(
          'h-11 w-full appearance-none rounded-sm border border-cream-300 bg-white pl-3.5 pr-10 text-sm text-wine-900 focus:border-wine-600 focus:outline-none focus:ring-2 focus:ring-wine-600/25',
          className,
        )}
        {...props}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-wine-700" />
    </div>
  ),
)
Select.displayName = 'Select'
