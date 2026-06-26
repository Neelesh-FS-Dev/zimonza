import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { Toaster } from '@/components/ui/Toaster'

// Let the browser keep/restore scroll on back/forward; we manage forward nav.
if (typeof history !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

export function Layout() {
  const { pathname } = useLocation()
  const navType = useNavigationType()
  useEffect(() => {
    // Only reset to top on a new (PUSH/REPLACE) navigation. On POP (back/forward)
    // leave the position so the browser/user keeps their place in the list.
    if (navType !== 'POP') window.scrollTo({ top: 0 })
  }, [pathname, navType])

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-sm focus:bg-wine-800 focus:px-4 focus:py-2 focus:text-cream-50"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  )
}
