export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://www.vasiceyoghurt.com'
).replace(/\/$/, '')

/**
 * Central business configuration.
 * Values marked as TODO must be confirmed by Vas Ice Yoghurt before launch.
 */
export const SITE = {
  name: 'Vas Ice Yoghurt',
  shortName: 'Vas',
  legalName: 'Vas Ice Yoghurt',
  tagline: 'Healthy. Fresh. Naturally.',
  url: SITE_URL,
  email: 'hello@vasiceyoghurt.com', // TODO: confirm official email address
  country: 'Nigeria',
  currency: 'NGN',
  currencySymbol: '₦',
  /** Social links are placeholders until the official profiles are supplied. */
  socials: {
    facebook: '#',
    instagram: '#',
    youtube: '#',
  },
} as const

export const isPlaceholderLink = (href: string) => !href || href === '#'
