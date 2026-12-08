export interface NavLinkItem {
  to: string
  label: string
  end?: boolean
}

export const NAV_LINKS: NavLinkItem[] = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/why-us', label: 'Why Us' },
  { to: '/faq', label: 'FAQ' },
]
