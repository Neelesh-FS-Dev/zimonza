import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Seo } from '@/components/seo/Seo'

export default function NotFound() {
  return (
    <div className="container-page py-32 text-center">
      <Seo title="Page not found — Zimonza" />
      <p className="font-display text-7xl text-wine-300">404</p>
      <h1 className="mt-4 text-3xl text-cream-100">This page wandered off</h1>
      <p className="mt-2 text-sm text-cream-200/70">The page you’re looking for doesn’t exist or has moved.</p>
      <Link to="/" className="mt-6 inline-block"><Button size="lg">Back to Home</Button></Link>
    </div>
  )
}
