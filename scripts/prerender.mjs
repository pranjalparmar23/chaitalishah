// Runs after `vite build`. Writes a real HTML file for every address of the site (dist/about/index.html and so on),
// each with its own title, description, canonical address, social-sharing tags and structured data, plus
// dist/sitemap.xml and dist/404.html. GitHub Pages serves these files directly, so search engines
// see the right tags without running JavaScript.
import { createServer } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const server = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { allRoutes, metaForPath, renderHead, renderFallbackBody } = await server.ssrLoadModule('/src/lib/meta.js')
  const { canonicalFor } = await server.ssrLoadModule('/src/data/seo.js')
  const { site } = await server.ssrLoadModule('/src/data/content.js')

  const template = await readFile(join(dist, 'index.html'), 'utf8')
  if (!template.includes('<!--seo-head-->') || !template.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html is missing the <!--seo-head--> marker or the empty #root')
  }
  const nav = site.nav.map(([label, key]) => [label, key === 'home' ? '/' : `/${key}`])

  const page = (m, opts) =>
    template
      .replace(/<title>[\s\S]*?<\/title>\s*/, '')
      .replace(/<meta name="description"[^>]*>\s*/, '')
      .replace('<!--seo-head-->', renderHead(m, opts))
      .replace('<div id="root"></div>', `<div id="root">${renderFallbackBody(m, nav)}</div>`)

  const routes = allRoutes()
  for (const route of routes) {
    const html = page(metaForPath(route))
    const file = route === '/' ? join(dist, 'index.html') : join(dist, route, 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }

  // GitHub Pages shows 404.html (with a 404 status) for any other address; the app then sends the visitor home.
  await writeFile(join(dist, '404.html'), page(metaForPath('/'), { noindex: true }))

  const day = new Date().toISOString().slice(0, 10)
  const urls = routes.map((r) => `  <url><loc>${canonicalFor(r)}</loc><lastmod>${day}</lastmod></url>`).join('\n')
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  console.log(`prerender: wrote ${routes.length} pages, 404.html and sitemap.xml`)
} finally {
  await server.close()
}
