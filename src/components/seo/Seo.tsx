import { useEffect } from 'react'
import { SITE, SITE_URL } from '@/config/site'
import { IMAGES } from '@/data/images'

export interface SeoProps {
  title: string
  description: string
  path: string
  image?: string
  /** Extra JSON-LD structured data blocks to inject for this page. */
  jsonLd?: Record<string, unknown>[]
  type?: 'website' | 'article'
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

/**
 * Lightweight document-head manager. Applies per-page metadata (title,
 * description, canonical, Open Graph, Twitter) and optional JSON-LD.
 */
export function Seo({ title, description, path, image, jsonLd, type = 'website' }: SeoProps) {
  useEffect(() => {
    const url = `${SITE_URL}${path === '/' ? '/' : path}`
    const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`
    const rawImage = image ?? IMAGES.ogCover
    const ogImage = rawImage.startsWith('http') ? rawImage : `${SITE_URL}${rawImage}`

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertLink('canonical', url)

    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', SITE.name)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', ogImage)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', ogImage)
  }, [title, description, path, image, type])

  useEffect(() => {
    if (!jsonLd?.length) return
    const nodes = jsonLd.map((block) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.seo = 'page'
      script.textContent = JSON.stringify(block)
      document.head.appendChild(script)
      return script
    })
    return () => nodes.forEach((node) => node.remove())
  }, [jsonLd])

  return null
}
