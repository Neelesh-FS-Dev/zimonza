import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
  type ReactNode,
} from 'react'
import type { CartLine, Product, Variant } from '@/types'

interface Toast { id: number; message: string }

interface ShopContextValue {
  cart: CartLine[]
  cartCount: number
  cartTotal: number
  addToCart: (product: Product, variant: Variant, qty?: number) => void
  removeLine: (variantId: string) => void
  wishlist: Set<string>
  isWishlisted: (id: string) => boolean
  toggleWishlist: (id: string) => void
  toasts: Toast[]
  notify: (message: string) => void
}

const ShopContext = createContext<ShopContextValue | null>(null)

function loadWishlist(): Set<string> {
  try {
    const raw = localStorage.getItem('zmz:wishlist')
    return new Set(raw ? (JSON.parse(raw) as string[]) : [])
  } catch {
    return new Set()
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([])
  const [wishlist, setWishlist] = useState<Set<string>>(loadWishlist)
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(0)

  useEffect(() => {
    localStorage.setItem('zmz:wishlist', JSON.stringify([...wishlist]))
  }, [wishlist])

  const notify = useCallback((message: string) => {
    const id = ++toastId.current
    setToasts((t) => [...t, { id, message }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600)
  }, [])

  const addToCart = useCallback((product: Product, variant: Variant, qty = 1) => {
    setCart((lines) => {
      const existing = lines.find((l) => l.variant.id === variant.id)
      if (existing) {
        return lines.map((l) => (l.variant.id === variant.id ? { ...l, qty: l.qty + qty } : l))
      }
      return [...lines, { product, variant, qty }]
    })
    notify(`Added “${product.title}” to bag`)
  }, [notify])

  const removeLine = useCallback((variantId: string) => {
    setCart((lines) => lines.filter((l) => l.variant.id !== variantId))
  }, [])

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((set) => {
      const next = new Set(set)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const value = useMemo<ShopContextValue>(() => ({
    cart,
    cartCount: cart.reduce((n, l) => n + l.qty, 0),
    cartTotal: cart.reduce((n, l) => n + l.variant.price * l.qty, 0),
    addToCart,
    removeLine,
    wishlist,
    isWishlisted: (id) => wishlist.has(id),
    toggleWishlist,
    toasts,
    notify,
  }), [cart, wishlist, toasts, addToCart, removeLine, toggleWishlist, notify])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used within ShopProvider')
  return ctx
}
