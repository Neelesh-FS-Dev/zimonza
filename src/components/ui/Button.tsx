import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-all duration-200 ease-[var(--ease-soft)] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2',
  {
    variants: {
      variant: {
        primary: 'bg-wine-600 text-cream-50 hover:bg-wine-500 active:bg-wine-700 shadow-sm',
        secondary: 'bg-night-800 text-cream-100 hover:bg-night-700 border border-night-700',
        outline: 'border border-gold-500/60 text-gold-300 hover:bg-gold-500 hover:text-wine-950',
        ghost: 'text-cream-200 hover:bg-night-800',
        gold: 'bg-gold-500 text-wine-950 hover:bg-gold-400',
        link: 'text-gold-300 underline-offset-4 hover:underline p-0 h-auto',
      },
      size: {
        sm: 'h-9 px-3 text-sm rounded-sm',
        md: 'h-11 px-5 text-sm rounded-sm',
        lg: 'h-13 px-7 text-base rounded-sm',
        icon: 'h-10 w-10 rounded-full',
      },
      block: { true: 'w-full' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, block, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, block }), className)} {...props} />
  ),
)
Button.displayName = 'Button'
