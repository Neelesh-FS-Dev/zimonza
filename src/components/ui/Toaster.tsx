import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useShop } from '@/store/shop'

export function Toaster() {
  const { toasts } = useShop()
  return (
    <div className="bottom-safe pointer-events-none fixed left-1/2 z-[200] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-md bg-wine-900 px-4 py-3 text-sm text-cream-50 shadow-pop"
          >
            <CheckCircle2 size={18} className="shrink-0 text-gold-400" />
            <span className="line-clamp-1">{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
