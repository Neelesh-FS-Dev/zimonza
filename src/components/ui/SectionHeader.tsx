import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  viewAllHref?: string
  className?: string
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'center', viewAllHref, className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col gap-2',
        align === 'center' ? 'items-center text-center' : 'items-start',
        viewAllHref && 'sm:flex-row sm:items-end sm:justify-between sm:text-left',
        className,
      )}
    >
      <div className={cn('flex flex-col gap-2', align === 'center' && !viewAllHref && 'items-center')}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="text-2xl text-cream-100 sm:text-3xl md:text-4xl">{title}</h2>
        {subtitle && <p className="max-w-xl text-sm text-cream-200/70">{subtitle}</p>}
      </div>
      {viewAllHref && (
        <Link
          to={viewAllHref}
          className="shrink-0 text-sm font-medium text-gold-300 underline-offset-4 hover:underline"
        >
          View all →
        </Link>
      )}
    </div>
  )
}
