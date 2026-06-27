import { useParams } from 'react-router-dom'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { AccordionItem } from '@/components/ui/Accordion'
import { Seo } from '@/components/seo/Seo'

const CONTENT: Record<string, { title: string; intro: string; body?: string[]; faq?: [string, string][] }> = {
  about: { title: 'About Zimonza', intro: 'Where Indian heritage meets modern elegance.', body: [
    'Zimonza was born from a love of India’s textile traditions. We work directly with skilled artisans to bring you handcrafted ethnic wear that blends timeless craft with a contemporary sensibility.',
    'From bridal lehengas to everyday sarees, every piece is finished with care and delivered across India with 24-hour dispatch on ready-to-ship styles.',
  ] },
  contact: { title: 'Contact Us', intro: 'We’re here to help, seven days a week.', body: [
    'Email: care@zimonza.example · Phone: +91 00000 00000', 'Hours: Mon–Sun, 10am–7pm IST.',
  ] },
  shipping: { title: 'Shipping Policy', intro: 'Free shipping across India.', body: [
    'Ready-to-ship orders are dispatched within 24 hours. Custom-fitted orders ship in 7–10 days. Cash on Delivery is available on most pincodes.',
  ] },
  returns: { title: 'Returns & Exchange', intro: 'Easy 7-day exchange.', body: [
    'Items can be exchanged within 7 days of delivery in unused, original condition. Custom-fitted and made-to-measure orders are non-returnable.',
  ] },
  privacy: { title: 'Privacy Policy', intro: 'Your data, respected.', body: ['We collect only what we need to fulfil your order and improve your experience. We never sell your data.'] },
  terms: { title: 'Terms of Service', intro: 'The essentials.', body: ['By using this site you agree to our terms. This is an educational UI recreation and not affiliated with any brand.'] },
  'size-guide': { title: 'Size Guide', intro: 'Find your perfect fit.', body: ['Measurements are in inches. For custom fitting, share your bust, waist and hip at checkout and our tailors will craft to your measurements.'] },
  faq: { title: 'Frequently Asked Questions', intro: 'Answers to common questions.', faq: [
    ['How long does delivery take?', 'Ready-to-ship orders arrive in 3–6 days; custom orders in 7–10 days.'],
    ['Do you offer Cash on Delivery?', 'Yes, COD is available on most pincodes across India.'],
    ['Can I get custom fitting?', 'Absolutely — choose “Custom Size” and provide measurements at checkout.'],
    ['What is your return policy?', 'Easy 7-day exchange on unused items. Custom orders are non-returnable.'],
  ] },
  blog: { title: 'The Zimonza Journal', intro: 'Style notes, drape guides and wedding edits.', body: [
    'Our blog is where we share styling inspiration, fabric care tips and behind-the-scenes stories from our artisans. Full articles coming soon.',
  ] },
}

export default function StaticPage({ slug: slugProp }: { slug?: string }) {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? 'about'
  const page = CONTENT[slug] ?? { title: slug.replace(/-/g, ' '), intro: 'Content coming soon.' }

  return (
    <div className="container-page py-10">
      <Seo title={`${page.title} — Zimonza`} description={page.intro} />
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: page.title }]} />
      <div className="mx-auto mt-6 max-w-3xl">
        <span className="eyebrow">Zimonza</span>
        <h1 className="mt-2 text-3xl text-cream-100 md:text-4xl">{page.title}</h1>
        <p className="mt-3 text-lg text-cream-200/80">{page.intro}</p>
        {page.body && (
          <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-cream-200/80">
            {page.body.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
        {page.faq && (
          <div className="mt-8">
            {page.faq.map(([q, a]) => <AccordionItem key={q} title={q}>{a}</AccordionItem>)}
          </div>
        )}
      </div>
    </div>
  )
}
