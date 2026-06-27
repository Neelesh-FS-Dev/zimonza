import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { mainNav } from '@/data/navigation'
import { cn } from '@/lib/utils'
import { Sheet } from '@/components/ui/Sheet'

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <Sheet open={open} onClose={onClose} side="left" title="Menu">
      <nav className="flex flex-col py-2" aria-label="Mobile">
        {mainNav.map((item) => {
          const hasMenu = Boolean(item.megaMenu)
          const isOpen = expanded === item.handle
          return (
            <div key={item.handle} className="border-b border-night-700">
              <div className="flex items-center">
                <Link
                  to={`/collections/${item.handle}`}
                  onClick={onClose}
                  className={cn(
                    'flex-1 px-5 py-3.5 text-sm font-medium uppercase tracking-wide',
                    item.highlight ? 'text-gold-300' : 'text-cream-100',
                  )}
                >
                  {item.label}
                </Link>
                {hasMenu && (
                  <button
                    aria-label={`Toggle ${item.label}`}
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : item.handle)}
                    className="grid h-11 w-12 place-items-center text-gold-300"
                  >
                    <ChevronDown size={18} className={cn('transition-transform', isOpen && 'rotate-180')} />
                  </button>
                )}
              </div>
              <AnimatePresence initial={false}>
                {hasMenu && isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden bg-night-900"
                  >
                    <div className="flex flex-col gap-4 px-5 py-4">
                      {item.megaMenu!.map((group) => (
                        <div key={group.heading}>
                          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-400">
                            {group.heading}
                          </p>
                          <ul className="flex flex-col gap-1.5">
                            {group.items.map((it) => (
                              <li key={it.handle}>
                                <Link
                                  to={`/collections/${it.handle}`}
                                  onClick={onClose}
                                  className="text-sm text-cream-200/80"
                                >
                                  {it.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
        <div className="flex flex-col gap-1 px-5 py-5 text-sm">
          <Link to="/account" onClick={onClose} className="py-1.5 text-cream-200">My Account</Link>
          <Link to="/wishlist" onClick={onClose} className="py-1.5 text-cream-200">Wishlist</Link>
          <Link to="/pages/contact" onClick={onClose} className="py-1.5 text-cream-200">Contact Us</Link>
        </div>
      </nav>
    </Sheet>
  )
}
