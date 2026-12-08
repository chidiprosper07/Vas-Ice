import { IMAGES } from '@/data/images'

export interface PageSeo {
  title: string
  description: string
  image?: string
}

/**
 * Single source of truth for per-page metadata.
 * Used by the client Seo component and by the build-time prerenderer.
 */
export const PAGE_SEO: Record<string, PageSeo> = {
  '/': {
    title: 'Vas Ice Yoghurt | Fresh Probiotic Yoghurt in Nigeria',
    description:
      'Vas Ice Yoghurt is a Nigerian yoghurt brand crafting fresh probiotic, naturally cultured yoghurt. Explore our flavours, order on WhatsApp or become a distributor.',
    image: IMAGES.ogCover,
  },
  '/about': {
    title: 'Our Story | Vas Ice Yoghurt',
    description:
      'Learn how Vas Ice Yoghurt grew from a simple belief — that everyone deserves delicious, nutritious and refreshing yoghurt made from quality ingredients.',
    image: IMAGES.aboutStory,
  },
  '/products': {
    title: 'Our Yoghurt Products & Flavours | Vas Ice Yoghurt',
    description:
      'Browse the Vas Ice Yoghurt range — Strawberry, Natural Plain, Vanilla Bean, Greek Premium, Blueberry Bliss, Mixed Berry Delight, Banana Bliss and Tropical Dream.',
    image: IMAGES.hero,
  },
  '/why-us': {
    title: 'Why Choose Vas | Vas Ice Yoghurt',
    description:
      'Probiotic goodness, quality ingredients, premium standards and delicious taste. Discover why families and retailers across Nigeria choose Vas Ice Yoghurt.',
    image: IMAGES.freshnessBowl,
  },
  '/faq': {
    title: 'Frequently Asked Questions | Vas Ice Yoghurt',
    description:
      'Answers about our flavours, ingredients, storage, delivery, bulk orders and how to become a Vas Ice Yoghurt distributor.',
    image: IMAGES.heroBottles,
  },
  '/become-a-distributor': {
    title: 'Become a Distributor | Vas Ice Yoghurt',
    description:
      'Partner with Vas Ice Yoghurt. Apply to become a distributor and bring fresh, naturally cultured yoghurt to customers in your area.',
    image: IMAGES.distributor,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Vas Ice Yoghurt',
    description:
      'How Vas Ice Yoghurt collects, uses and protects your personal information when you browse our site or place an order.',
    image: IMAGES.ogCover,
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | Vas Ice Yoghurt',
    description:
      'The terms and conditions that govern your use of the Vas Ice Yoghurt website, orders and distributor enquiries.',
    image: IMAGES.ogCover,
  },
}

export function getSeo(path: string): PageSeo & { path: string } {
  const seo = PAGE_SEO[path] ?? PAGE_SEO['/']
  return { ...seo, path }
}
