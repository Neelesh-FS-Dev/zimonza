import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Skeleton } from '@/components/ui/Skeleton'

// Route-level code splitting (Phase 10).
const Home = lazy(() => import('@/pages/Home'))
const Collection = lazy(() => import('@/pages/Collection'))
const Product = lazy(() => import('@/pages/Product'))
const Cart = lazy(() => import('@/pages/Cart'))
const Wishlist = lazy(() => import('@/pages/Wishlist'))
const Search = lazy(() => import('@/pages/Search'))
const Account = lazy(() => import('@/pages/Account'))
const StaticPage = lazy(() => import('@/pages/StaticPage'))
const NotFound = lazy(() => import('@/pages/NotFound'))

function PageFallback() {
  return (
    <div className="container-page py-16">
      <Skeleton className="mb-6 h-8 w-64" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4]" />)}
      </div>
    </div>
  )
}

const wrap = (el: React.ReactNode) => <Suspense fallback={<PageFallback />}>{el}</Suspense>

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={wrap(<Home />)} />
        <Route path="/collections/:handle" element={wrap(<Collection />)} />
        <Route path="/products/:handle" element={wrap(<Product />)} />
        <Route path="/cart" element={wrap(<Cart />)} />
        <Route path="/wishlist" element={wrap(<Wishlist />)} />
        <Route path="/search" element={wrap(<Search />)} />
        <Route path="/account" element={wrap(<Account />)} />
        <Route path="/account/orders" element={wrap(<Account />)} />
        <Route path="/pages/:slug" element={wrap(<StaticPage />)} />
        <Route path="/blog" element={wrap(<StaticPage slug="blog" />)} />
        <Route path="/blog/:slug" element={wrap(<StaticPage />)} />
        <Route path="*" element={wrap(<NotFound />)} />
      </Route>
    </Routes>
  )
}
