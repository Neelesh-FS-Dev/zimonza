import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 font-semibold uppercase tracking-wide rounded-xs',
  {
    variants: {
      variant: {
        exclusive: 'bg-wine-700 text-cream-50',
        sale: 'bg-gold-500 text-wine-950',
        new: 'bg-success text-white',
        bestseller: 'bg-wine-950 text-gold-300',
        soft: 'bg-night-800 text-cream-200',
      },
      size: {
        xs: 'text-[10px] px-1.5 py-0.5',
        sm: 'text-[11px] px-2 py-0.5',
      },
    },
    defaultVariants: { variant: 'soft', size: 'sm' },
  },
)

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
}
