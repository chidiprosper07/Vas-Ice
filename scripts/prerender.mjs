/**
 * Build-time prerenderer.
 *
 * Renders each public route to static HTML (content + per-page metadata)
 * and writes it to dist/<route>/index.html so search engines receive fully
 * rendered markup. Failures are non-fatal: the client-rendered build remains
 * deployable.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const distDir = path.join(root, 'dist')

const ROUTES = [
  '/',
  '/about',
  '/products',
  '/why-us',
  '/faq',
  '/become-a-distributor',
  '/privacy-policy',
  '/terms-and-conditions',
]

const stripHeadPatterns = [
  /<title>[\s\S]*?<\/title>\s*/,
  /<meta\s+name="description"[\s\S]*?>\s*/,
  /<link\s+rel="canonical"[\s\S]*?>\s*/,
  /<meta\s+property="og:[^"]*"[\s\S]*?>\s*/g,
  /<meta\s+name="twitter:[^"]*"[\s\S]*?>\s*/g,
]

async function main() {
  const serverEntry = pathToFileURL(path.join(root, 'dist-server/entry-server.js')).href
  const { render } = await import(serverEntry)
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

  for (const route of ROUTES) {
    const { html, head } = render(route)

    let page = template
    for (const pattern of stripHeadPatterns) {
      page = page.replace(pattern, '')
    }
    page = page
      .replace('</head>', `  ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`)

    const outDir = route === '/' ? distDir : path.join(distDir, route.slice(1))
    await mkdir(outDir, { recursive: true })
    await writeFile(path.join(outDir, 'index.html'), page, 'utf8')
    console.log(`prerendered ${route}`)
  }
}

main().catch((error) => {
  console.warn('[prerender] skipped:', error?.message ?? error)
})
