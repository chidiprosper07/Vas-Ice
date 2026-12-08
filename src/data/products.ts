import type { Product } from '@/types'

/**
 * Product catalogue.
 *
 * NOTE: Names, prices and category groupings follow the supplied design
 * references and should be replaced by the confirmed Vas Ice Yoghurt
 * catalogue before launch. Imagery and descriptions are placeholders —
 * product images live in `public/images/products`.
 */
export const products: Product[] = [
  {
    id: 'strawberry-yoghurt',
    name: 'Strawberry Yoghurt',
    shortDescription: 'Naturally fruity & refreshing.',
    description:
      'A smooth, creamy yoghurt blended with ripe strawberry character for a bright, refreshing taste.',
    price: 1500,
    unit: '500ml bottle',
    category: 'fruity',
    badge: 'Bestseller',
    popularity: 98,
    image: '/images/products/strawberry-yoghurt.jpg',
    inStock: true,
  },
  {
    id: 'natural-plain-yoghurt',
    name: 'Natural Plain Yoghurt',
    shortDescription: 'Pure & wholesome.',
    description:
      'Our classic naturally cultured plain yoghurt — simple, versatile and made for everyday goodness.',
    price: 1500,
    unit: '500ml bottle',
    category: 'creamy',
    popularity: 92,
    image: '/images/products/natural-plain-yoghurt.jpg',
    inStock: true,
  },
  {
    id: 'vanilla-bean-yoghurt',
    name: 'Vanilla Bean Yoghurt',
    shortDescription: 'Smooth vanilla goodness.',
    description:
      'Creamy yoghurt with a delicate vanilla bean flavour for a mellow, naturally sweet finish.',
    price: 1500,
    unit: '500ml bottle',
    category: 'creamy',
    popularity: 88,
    image: '/images/products/vanilla-bean-yoghurt.jpg',
    inStock: true,
  },
  {
    id: 'greek-premium-yoghurt',
    name: 'Greek Premium Yoghurt',
    shortDescription: 'Thick, creamy & nutritious.',
    description:
      'A premium, extra-thick yoghurt crafted for a rich, indulgent texture and a clean, creamy taste.',
    price: 1800,
    unit: '500ml bottle',
    category: 'premium',
    badge: 'Premium',
    popularity: 90,
    image: '/images/products/greek-premium-yoghurt.jpg',
    inStock: true,
  },
  {
    id: 'blueberry-bliss',
    name: 'Blueberry Bliss',
    shortDescription: 'Bursting with real blueberry.',
    description:
      'Creamy yoghurt with the deep, juicy character of blueberries for a berry-lover favourite.',
    price: 1500,
    unit: '500ml bottle',
    category: 'fruity',
    popularity: 84,
    image: '/images/products/blueberry-bliss.jpg',
    inStock: true,
  },
  {
    id: 'mixed-berry-delight',
    name: 'Mixed Berry Delight',
    shortDescription: 'A medley of berry flavours.',
    description:
      'A lively blend of mixed berries folded into smooth, creamy yoghurt for a fresh, fruity finish.',
    price: 1800,
    unit: '500ml bottle',
    category: 'fruity',
    popularity: 82,
    image: '/images/products/mixed-berry-delight.jpg',
    inStock: true,
  },
  {
    id: 'banana-bliss',
    name: 'Banana Bliss',
    shortDescription: 'Rich, smooth banana taste.',
    description:
      'Velvety yoghurt with a full banana flavour — comforting, creamy and satisfying.',
    price: 1800,
    unit: '500ml bottle',
    category: 'premium',
    popularity: 76,
    image: '/images/products/banana-bliss.jpg',
    inStock: true,
  },
  {
    id: 'tropical-dream',
    name: 'Tropical Dream',
    shortDescription: 'A tropical fruit sensation.',
    description:
      'A refreshing tropical blend of fruit flavours folded into our signature creamy yoghurt.',
    price: 1800,
    unit: '500ml bottle',
    category: 'premium',
    popularity: 74,
    image: '/images/products/tropical-dream.jpg',
    inStock: true,
  },
]

export const getProductById = (id: string) => products.find((product) => product.id === id)
