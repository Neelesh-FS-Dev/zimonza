import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { mainNav } from '@/data/navigation'
import type { NavItem } from '@/types'
import { cn } from '@/lib/utils'
import { useShop } from '@/store/shop'
import { AnnouncementBar } from './AnnouncementBar'
import { MobileNav } from './MobileNav'
import { Sheet } from '@/components/ui/Sheet'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

function MegaMenu({ item }: { item: NavItem }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-0 right-0 top-full z-50 border-t border-night-700 bg-night-950 shadow-pop"
    >
      <div className="container-page grid grid-cols-4 gap-8 py-8">
        {item.megaMenu!.map((group) => (
          <div key={group.heading}>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              {group.heading}
            </h4>
            <ul className="flex flex-col gap-2">
              {group.items.map((it) => (
                <li key={it.handle}>
                  <Link
                    to={`/collections/${it.handle}`}
                    className="text-sm text-cream-200/80 transition-colors hover:text-gold-300"
                  >
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-1 rounded-md bg-wine-800 p-5 text-cream-50">
          <span className="eyebrow text-gold-300">Featured</span>
          <p className="mt-2 font-display text-xl leading-tight">{item.label} Edit</p>
          <p className="mt-1 text-sm text-cream-200/80">Up to 70% off this season.</p>
          <Link
            to={`/collections/${item.handle}`}
            className="mt-4 inline-block text-sm font-medium text-gold-300 underline-offset-4 hover:underline"
          >
            Shop now →
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { cartCount, wishlist } = useShop()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setSearchOpen(false)
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  const iconBtn = 'relative grid h-10 w-10 place-items-center rounded-full text-cream-200 hover:bg-night-900'

  return (
    <header className="sticky top-0 z-50">
      <AnnouncementBar />
      <div
        className={cn(
          'border-b border-night-700 bg-night-950/95 backdrop-blur transition-all duration-300',
          scrolled ? 'py-2' : 'py-3.5',
        )}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="container-page flex items-center justify-between gap-4">
          {/* Mobile menu toggle */}
          <button className={cn(iconBtn, 'lg:hidden')} aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <Menu size={22} />
          </button>

          {/* Logo (placeholder wordmark, not the proprietary logo) — centered on mobile */}
          <Link
            to="/"
            className="flex flex-1 items-center justify-center gap-2 lg:flex-none lg:justify-start"
            aria-label="Zimonza home"
          >
            <span
              className={cn(
                'font-display font-semibold tracking-[0.2em] text-cream-200 transition-all sm:tracking-[0.28em]',
                scrolled ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl',
              )}
            >
              ZIMONZA
            </span>
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-0.5">
            <button className={iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search size={20} />
            </button>
            <Link to="/account" className={cn(iconBtn, 'hidden sm:grid')} aria-label="Account">
              <User size={20} />
            </Link>
            <Link to="/wishlist" className={iconBtn} aria-label="Wishlist">
              <Heart size={20} />
              {wishlist.size > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-wine-700 px-1 text-[10px] font-semibold text-cream-50">
                  {wishlist.size}
                </span>
              )}
            </Link>
            <Link to="/cart" className={iconBtn} aria-label={`Cart, ${cartCount} items`}>
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-wine-700 px-1 text-[10px] font-semibold text-cream-50">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Desktop nav — own row, centered, wraps-free across 9 categories */}
        <nav className="hidden lg:block" aria-label="Primary">
          <ul className="container-page flex items-center justify-center gap-x-6 gap-y-1 xl:gap-x-8">
            {mainNav.map((item) => (
              <li key={item.handle} onMouseEnter={() => setActiveMenu(item.megaMenu ? item.handle : null)}>
                <Link
                  to={`/collections/${item.handle}`}
                  className={cn(
                    'flex items-center gap-1 py-1.5 text-[12px] font-medium uppercase tracking-wide transition-colors xl:text-[13px]',
                    item.highlight ? 'text-gold-300' : 'text-cream-100/80 hover:text-gold-300',
                    activeMenu === item.handle && 'text-gold-300',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mega menu panel */}
        <AnimatePresence>
          {activeMenu && mainNav.find((n) => n.handle === activeMenu)?.megaMenu && (
            <MegaMenu item={mainNav.find((n) => n.handle === activeMenu)!} />
          )}
        </AnimatePresence>
      </div>

      {/* Search drawer */}
      <Sheet open={searchOpen} onClose={() => setSearchOpen(false)} side="top" title="Search">
        <form onSubmit={submitSearch} className="container-page flex flex-col gap-4 py-6">
          <div className="flex gap-2">
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sarees, lehengas, sherwanis…"
              className="h-12"
            />
            <Button type="submit" size="lg">Search</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Bridal Lehenga', 'Silk Saree', 'Anarkali', 'Groom Sherwani'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => { setQuery(t); }}
                className="rounded-full border border-night-700 px-3 py-1.5 text-xs text-cream-200 hover:bg-night-900"
              >
                {t}
              </button>
            ))}
          </div>
        </form>
      </Sheet>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  )
}
