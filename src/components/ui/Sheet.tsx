import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SheetProps {
  open: boolean
  onClose: () => void
  side?: 'left' | 'right' | 'top'
  title?: string
  children: ReactNode
  className?: string
}

/** Accessible slide-in drawer (mobile nav, cart, filters). Locks scroll + ESC to close. */
export function Sheet({ open, onClose, side = 'right', title, children, className }: SheetProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const offscreen =
    side === 'left' ? { x: '-100%' } : side === 'top' ? { y: '-100%' } : { x: '100%' }
  const position =
    side === 'left'
      ? 'left-0 top-0 h-full w-[88%] max-w-sm'
      : side === 'top'
        ? 'left-0 top-0 w-full max-h-[90dvh]'
        : 'right-0 top-0 h-full w-[88%] max-w-md'

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.button
            aria-label="Close"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-wine-950/45 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={offscreen}
            animate={{ x: 0, y: 0 }}
            exit={offscreen}
            transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className={cn('absolute flex flex-col bg-night-950 shadow-pop', position, className)}
          >
            <div className="flex items-center justify-between border-b border-night-700 px-5 py-4">
              <span className="font-display text-lg text-cream-100">{title}</span>
              <button onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full hover:bg-night-900">
                <X size={18} className="text-cream-200" />
              </button>
            </div>
            <div className="scroll-thin flex-1 overflow-y-auto pb-safe">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
