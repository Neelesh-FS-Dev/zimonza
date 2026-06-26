import { useState } from 'react'
import { cn, seededRandom } from '@/lib/utils'
import { ethnicImage } from '@/lib/images'

interface PlaceholderProps {
  /** Stable seed → deterministic image + gradient fallback. */
  seed?: number
  /** Tailwind aspect-ratio class, e.g. "aspect-[3/4]". */
  aspect?: string
  /** Narrows the image pool (saree / lehenga-choli / sherwani / …). */
  category?: string
  label?: string
  rounded?: string
  className?: string
  /** Eager-load above-the-fold images. */
  priority?: boolean
}

/**
 * Image slot. Renders a royalty-free stock photo (deterministic by seed) over a
 * brand-tinted gradient that doubles as the loading + error fallback — so no
 * proprietary photography ships and the UI never shows a broken image.
 */
export function Placeholder({
  seed = 1,
  aspect = 'aspect-[3/4]',
  category,
  label = 'Zimonza',
  rounded = 'rounded-md',
  className,
  priority = false,
}: PlaceholderProps) {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  const palette = ['#7a1f3d', '#9e2f55', '#b8862b', '#5f1a31', '#1f4d2e', '#4a2358', '#1f7a7a', '#d4a23a']
  const a = palette[Math.floor(seededRandom(seed) * palette.length)]
  const b = palette[Math.floor(seededRandom(seed + 3) * palette.length)]
  const angle = Math.floor(seededRandom(seed + 1) * 360)
  const src = ethnicImage(seed, category)

  return (
    <div
      className={cn('relative w-full overflow-hidden', aspect, rounded, className)}
      style={{ background: `linear-gradient(${angle}deg, ${a}, ${b})` }}
    >
      {/* Gradient overlay + label, visible until the photo loads or on error */}
      <div
        className={cn(
          'absolute inset-0 grid place-items-center transition-opacity duration-500',
          loaded && !errored ? 'opacity-0' : 'opacity-100',
        )}
        aria-hidden
      >
        <span className="font-display text-sm tracking-[0.3em] text-white/70 uppercase">{label}</span>
      </div>

      {!errored && (
        <img
          src={src}
          alt={`${label} — ethnic wear`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-700 ease-[var(--ease-soft)]',
            loaded ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  )
}
