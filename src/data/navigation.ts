import type { NavItem } from '@/types'

/* Phase 2: navigation model — mirrors the real Zimonza top nav + mega menus. */
export const announcements: string[] = [
  'Mid-Season Sale — Up to 70% OFF',
  'Free Shipping across India',
  'Additional 5% OFF on Prepaid Orders',
  '24-Hour Dispatch on Ready-to-Ship',
]

export const mainNav: NavItem[] = [
  { label: 'Zimonza Exclusive', handle: 'zimonza-exclusive', highlight: true },
  { label: 'New Arrival', handle: 'new-arrival' },
  { label: 'Bestseller', handle: 'bestseller' },
  {
    label: 'Sherwani',
    handle: 'sherwani',
    megaMenu: [
      { heading: 'Shop By Type', items: [
        { label: 'Groom Sherwani', handle: 'sherwani?type=groom' },
        { label: 'Indo Western', handle: 'sherwani?type=indo-western' },
        { label: 'Children', handle: 'sherwani?type=children' },
      ] },
      { heading: 'Shop By Fabric', items: [
        { label: 'Banglory Silk', handle: 'sherwani?fabric=banglory' },
        { label: 'Malai', handle: 'sherwani?fabric=malai' },
        { label: 'Jacquard', handle: 'sherwani?fabric=jacquard' },
      ] },
      { heading: 'Shop By Work', items: [
        { label: 'Embroidery', handle: 'sherwani?work=embroidery' },
        { label: 'Khatli', handle: 'sherwani?work=khatli' },
        { label: 'Beads', handle: 'sherwani?work=beads' },
      ] },
    ],
  },
  {
    label: 'Saree',
    handle: 'saree',
    megaMenu: [
      { heading: 'Shop By Fabric', items: [
        { label: 'Silk', handle: 'saree?fabric=silk' },
        { label: 'Organza', handle: 'saree?fabric=organza' },
        { label: 'Georgette', handle: 'saree?fabric=georgette' },
        { label: 'Tissue', handle: 'saree?fabric=tissue' },
      ] },
      { heading: 'Shop By Work', items: [
        { label: 'Embroidery', handle: 'saree?work=embroidery' },
        { label: 'Sequins', handle: 'saree?work=sequins' },
        { label: 'Zari', handle: 'saree?work=zari' },
        { label: 'Printed', handle: 'saree?work=printed' },
      ] },
      { heading: 'Shop By Color', items: [
        { label: 'Red', handle: 'saree?color=Red' },
        { label: 'Black', handle: 'saree?color=Black' },
        { label: 'Pink', handle: 'saree?color=Pink' },
        { label: 'Lavender', handle: 'saree?color=Lavender' },
      ] },
    ],
  },
  {
    label: 'Salwar Kameez',
    handle: 'salwar-kameez',
    megaMenu: [
      { heading: 'Shop By Style', items: [
        { label: 'Anarkali', handle: 'salwar-kameez?style=anarkali' },
        { label: 'Sharara', handle: 'salwar-kameez?style=sharara' },
        { label: 'Palazzo', handle: 'salwar-kameez?style=palazzo' },
      ] },
      { heading: 'Shop By Fabric', items: [
        { label: 'Georgette', handle: 'salwar-kameez?fabric=georgette' },
        { label: 'Silk', handle: 'salwar-kameez?fabric=silk' },
        { label: 'Cotton', handle: 'salwar-kameez?fabric=cotton' },
      ] },
    ],
  },
  {
    label: 'Lehenga Choli',
    handle: 'lehenga-choli',
    megaMenu: [
      { heading: 'Shop By Occasion', items: [
        { label: 'Wedding', handle: 'lehenga-choli?occasion=wedding' },
        { label: 'Bridal', handle: 'lehenga-choli?occasion=bridal' },
        { label: 'Party Wear', handle: 'lehenga-choli?occasion=party' },
      ] },
      { heading: 'Shop By Fabric', items: [
        { label: 'Vichitra Silk', handle: 'lehenga-choli?fabric=vichitra-silk' },
        { label: 'Net', handle: 'lehenga-choli?fabric=net' },
        { label: 'Banarasi Silk', handle: 'lehenga-choli?fabric=banarasi' },
      ] },
    ],
  },
  { label: 'Gown', handle: 'gown' },
  { label: 'Co-Ord Set', handle: 'co-ord-set' },
]
