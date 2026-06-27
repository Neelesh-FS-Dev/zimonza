import { User, Package, MapPin, Heart, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Seo } from '@/components/seo/Seo'

/** Account shell — login form + dashboard preview (UI only, no real auth). */
export default function Account() {
  const tiles = [
    { Icon: Package, label: 'Orders', to: '/account/orders' },
    { Icon: MapPin, label: 'Addresses', to: '/account' },
    { Icon: Heart, label: 'Wishlist', to: '/wishlist' },
    { Icon: User, label: 'Profile', to: '/account' },
  ]
  return (
    <div className="container-page py-10">
      <Seo title="My Account — Zimonza" />
      <h1 className="text-3xl text-cream-100 md:text-4xl">My Account</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[360px_1fr]">
        <form onSubmit={(e) => e.preventDefault()} className="rounded-lg border border-night-700 bg-night-900 p-6">
          <h2 className="font-display text-xl text-cream-100">Sign in</h2>
          <div className="mt-4 flex flex-col gap-3">
            <Input type="email" placeholder="Email address" required />
            <Input type="password" placeholder="Password" required />
            <Button block size="lg" type="submit">Sign In</Button>
            <div className="flex justify-between text-xs text-gold-300">
              <Link to="/account" className="hover:underline">Forgot password?</Link>
              <Link to="/account" className="hover:underline">Create account</Link>
            </div>
          </div>
        </form>
        <div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {tiles.map(({ Icon, label, to }) => (
              <Link key={label} to={to} className="flex flex-col items-center gap-2 rounded-lg border border-night-700 bg-night-950 p-6 text-center hover:border-wine-400">
                <Icon size={22} className="text-gold-300" />
                <span className="text-sm font-medium text-cream-100">{label}</span>
              </Link>
            ))}
          </div>
          <button className="mt-6 flex items-center gap-2 text-sm text-gold-300/80 hover:text-gold-300">
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </div>
    </div>
  )
}
