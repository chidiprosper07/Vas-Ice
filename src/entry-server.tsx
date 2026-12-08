import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { CartProvider } from '@/context/CartContext'
import { AppRoutes } from '@/App'
import { SITE, SITE_URL } from '@/config/site'
import { getSeo } from '@/data/seo'
import { IMAGES } from '@/data/images'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export interface RenderResult {
  html: string
  head: string
}

/** Renders a route to static HTML plus its document-head tags. */
export function render(url: string): RenderResult {
  const html = renderToString(
    <CartProvider>
      <MemoryRouter initialEntries={[url]}>
        <AppRoutes />
      </MemoryRouter>
    </CartProvider>,
  )

  const seo = getSeo(url)
  const canonical = `${SITE_URL}${url === '/' ? '/' : url}`
  const rawImage = seo.image ?? IMAGES.ogCover
  const image = rawImage.startsWith('http') ? rawImage : `${SITE_URL}${rawImage}`

  const tags: string[] = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]

  return { html, head: tags.join('\n    ') }
}
