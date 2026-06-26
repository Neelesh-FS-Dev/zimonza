import { useState } from 'react'
import { Link } from 'react-router-dom'
// lucide removed brand-logo icons (trademark) — use neutral glyphs for placeholders.
import { Camera, Send, MessageCircle, Globe, Mail } from 'lucide-react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useShop } from '@/store/shop'

const columns = [
  {
    heading: 'Shop',
    links: [
      { label: 'New Arrivals', to: '/collections/new-arrival' },
      { label: 'Bestsellers', to: '/collections/bestseller' },
      { label: 'Sarees', to: '/collections/saree' },
      { label: 'Lehenga Choli', to: '/collections/lehenga-choli' },
      { label: 'Sherwani', to: '/collections/sherwani' },
    ],
  },
  {
    heading: 'Help',
    links: [
      { label: 'Shipping Policy', to: '/pages/shipping' },
      { label: 'Returns & Exchange', to: '/pages/returns' },
      { label: 'Track Order', to: '/account/orders' },
      { label: 'Size Guide', to: '/pages/size-guide' },
      { label: 'FAQ', to: '/pages/faq' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Zimonza', to: '/pages/about' },
      { label: 'Contact Us', to: '/pages/contact' },
      { label: 'Blog', to: '/blog' },
      { label: 'Privacy Policy', to: '/pages/privacy' },
      { label: 'Terms of Service', to: '/pages/terms' },
    ],
  },
]

function Newsletter() {
  const { notify } = useShop()
  const [email, setEmail] = useState('')
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (email) { notify('Subscribed! Watch your inbox for 10% off.'); setEmail('') } }}
      className="flex flex-col gap-3"
    >
      <h4 className="font-display text-xl text-cream-50">Join the Zimonza family</h4>
      <p className="text-sm text-cream-200/70">Get 10% off your first order, plus early access to sales.</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="border-wine-700 bg-wine-900 text-cream-50 placeholder:text-cream-200/40"
        />
        <Button type="submit" variant="gold" aria-label="Subscribe" className="shrink-0">
          <Mail size={16} /> Join
        </Button>
      </div>
    </form>
  )
}

export function Footer() {
  const socials = [Camera, Send, MessageCircle, Globe]
  return (
    <footer className="mt-20 bg-wine-950 text-cream-100">
      <div className="container-page grid grid-cols-1 gap-10 py-14 md:grid-cols-4 md:gap-8 lg:grid-cols-6 lg:gap-10">
        <div className="md:col-span-2">
          <span className="font-display text-2xl font-semibold tracking-[0.28em] text-cream-50">ZIMONZA</span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-200/70">
            Where Indian heritage meets modern elegance. Premium ethnic wear, crafted with intricate
            handwork and delivered across India.
          </p>
          <div className="mt-5 flex gap-2">
            {socials.map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-10 w-10 place-items-center rounded-full bg-wine-800 text-cream-100 transition-colors hover:bg-gold-500 hover:text-wine-950"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
        {/* Link columns: a neat 3-up row on mobile; on md+ `contents` dissolves the
            wrapper so each column becomes a direct cell of the parent grid. */}
        <div className="grid grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-8 md:contents">
          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{col.heading}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-cream-200/70 transition-colors hover:text-cream-50">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="md:col-span-2 lg:col-span-1">
          <Newsletter />
        </div>
      </div>
      <div className="border-t border-wine-800">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream-200/60 sm:flex-row">
          <p>© {2026} Zimonza — UI recreation for educational purposes. Not affiliated.</p>
          <p className="flex items-center gap-3">
            <span>Secure payments</span><span>·</span><span>Cash on Delivery</span><span>·</span><span>24-Hour Dispatch</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
