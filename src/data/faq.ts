import type { FaqItem } from '@/types'

/** Shown wherever a business policy still needs to be confirmed. */
export const PLACEHOLDER_ANSWER =
  'This answer is pending confirmation from Vas Ice Yoghurt. Please contact our team on WhatsApp and we will be happy to help.'

export const faqs: FaqItem[] = [
  {
    id: 'difference',
    question: 'What makes Vas Ice Yoghurt different?',
    answer:
      'Vas Ice Yoghurt is naturally cultured and crafted for a smooth, creamy texture. We focus on flavour, freshness and consistent quality in every bottle.',
    isPlaceholder: false,
  },
  {
    id: 'ingredients',
    question: 'What ingredients are used?',
    answer:
      'Our yoghurts are made from a cultured yoghurt base with fruit and flavour ingredients. The full ingredient list for each product is printed on the pack — contact us if you need details for a specific flavour.',
    isPlaceholder: false,
  },
  {
    id: 'flavours',
    question: 'What flavours are available?',
    answer:
      'Our current range includes Strawberry Yoghurt, Natural Plain Yoghurt, Vanilla Bean Yoghurt, Greek Premium Yoghurt, Blueberry Bliss, Mixed Berry Delight, Banana Bliss and Tropical Dream.',
    isPlaceholder: false,
  },
  {
    id: 'storage',
    question: 'How should I store my yoghurt?',
    answer:
      'Keep your yoghurt refrigerated and follow the storage instructions printed on the bottle. Shake gently before drinking if you prefer a smoother consistency.',
    isPlaceholder: false,
  },
  {
    id: 'shelf-life',
    question: 'What is the shelf life?',
    answer: PLACEHOLDER_ANSWER,
    isPlaceholder: true,
  },
  {
    id: 'delivery',
    question: 'Do you deliver?',
    answer: PLACEHOLDER_ANSWER,
    isPlaceholder: true,
  },
  {
    id: 'bulk',
    question: 'Can I place a bulk order?',
    answer:
      'Yes. Bulk and event orders can be arranged. Send us your requirements on WhatsApp and our team will confirm quantities, pricing and timing.',
    isPlaceholder: false,
  },
  {
    id: 'become-distributor',
    question: 'How can I become a distributor?',
    answer:
      'Complete the distributor application form on our Become a Distributor page and send your enquiry to our team on WhatsApp. We will review it and get back to you.',
    isPlaceholder: false,
  },
  {
    id: 'suitable',
    question: 'Is Vas Ice Yoghurt suitable for everyone?',
    answer: PLACEHOLDER_ANSWER,
    isPlaceholder: true,
  },
  {
    id: 'support',
    question: 'How can I contact customer support?',
    answer:
      'The fastest way to reach us is WhatsApp. You can also use the contact details in the footer and our team will respond as soon as possible.',
    isPlaceholder: false,
  },
]

/** A short selection used for the homepage preview. */
export const homeFaqs: FaqItem[] = [
  {
    id: 'place-order',
    question: 'How do I place an order?',
    answer:
      'Add the products you want to your cart, open the cart and complete the checkout details. Then send your order straight to us on WhatsApp and we will confirm it with you.',
    isPlaceholder: false,
  },
  faqs.find((faq) => faq.id === 'delivery')!,
  faqs.find((faq) => faq.id === 'ingredients')!,
]

export const distributorFaqs: FaqItem[] = [
  {
    id: 'd-qualify',
    question: 'Who can become a Vas distributor?',
    answer:
      'Retailers, wholesalers, supermarkets, distributors and resellers who can store and sell chilled dairy products in line with our handling guidance.',
    isPlaceholder: false,
  },
  {
    id: 'd-moq',
    question: 'Is there a minimum order quantity?',
    answer: PLACEHOLDER_ANSWER,
    isPlaceholder: true,
  },
  {
    id: 'd-terms',
    question: 'What are the distributor terms?',
    answer: PLACEHOLDER_ANSWER,
    isPlaceholder: true,
  },
  {
    id: 'd-how',
    question: 'How long does approval take?',
    answer: PLACEHOLDER_ANSWER,
    isPlaceholder: true,
  },
]
