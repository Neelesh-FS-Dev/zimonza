/**
 * SEO head tags. React 19 hoists <title>/<meta>/<link> to <head> automatically,
 * so no external helmet library is needed. (Phase 15.)
 */
interface SeoProps {
  title: string
  description?: string
  canonical?: string
  image?: string
  type?: 'website' | 'product' | 'article'
  /** JSON-LD structured data object(s). */
  jsonLd?: object | object[]
}

export function Seo({ title, description, canonical, image, type = 'website', jsonLd }: SeoProps) {
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  return (
    <>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={type} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }} />
      ))}
    </>
  )
}
