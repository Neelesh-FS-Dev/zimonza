import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Crumb {
  label: string
  href?: string
}

export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1.5 text-xs text-cream-200/70', className)}>
      {items.map((item, i) => {
        const last = i === items.length - 1
        return (
          <span key={i} className="flex items-center gap-1.5">
            {item.href && !last ? (
              <Link to={item.href} className="hover:text-gold-300 hover:underline">{item.label}</Link>
            ) : (
              <span className={cn(last && 'font-medium text-cream-100')} aria-current={last ? 'page' : undefined}>
                {item.label}
              </span>
            )}
            {!last && <ChevronRight size={13} className="text-gold-300/40" />}
          </span>
        )
      })}
    </nav>
  )
}
