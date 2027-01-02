import { describe, expect, it } from 'vitest'
import { allRoutes, metaForPath, renderHead } from './meta.js'
import { SITE_URL } from '../data/seo.js'
import { seriesList } from '../data/series.js'
import { blogPosts } from '../data/blog.js'
import { brandPages } from '../data/brands.js'

const routes = allRoutes()

describe('page titles, descriptions and addresses', () => {
  it('covers every page, series and video', () => {
    const videos = seriesList.reduce((n, s) => n + s.videos.length, 0)
    expect(routes.length).toBe(8 + blogPosts.length + brandPages.length + seriesList.length + videos)
    expect(new Set(routes).size).toBe(routes.length)
  })

  it('every page has its own title (75 characters at most) and a description of a sensible length', () => {
    const titles = routes.map((r) => metaForPath(r).title)
    expect(new Set(titles).size).toBe(titles.length)
    for (const r of routes) {
      const m = metaForPath(r)
      expect(m.known).toBe(true)
      expect(m.title.length, `${r} title: ${m.title}`).toBeLessThanOrEqual(75)
      expect(m.title).toMatch(/Chaittali Shahh/)
      expect(m.description.length, `${r} description`).toBeGreaterThanOrEqual(60)
      expect(m.description.length, `${r} description`).toBeLessThanOrEqual(160)
    }
  })

  it('canonical addresses are on the new domain, end with a slash and are all different', () => {
    const urls = routes.map((r) => metaForPath(r).canonical)
    expect(new Set(urls).size).toBe(urls.length)
    for (const u of urls) expect(u).toMatch(new RegExp(`^${SITE_URL}/(.*/)?$`))
    expect(metaForPath('/').canonical).toBe(`${SITE_URL}/`)
    expect(metaForPath('/about').canonical).toBe(`${SITE_URL}/about/`)
    expect(metaForPath('/about/').canonical).toBe(`${SITE_URL}/about/`)
  })

  it('the home page and the about page mention both spellings of her name', () => {
    for (const r of ['/', '/about']) {
      const m = metaForPath(r)
      expect(m.description).toMatch(/Chaittali Shahh/)
      expect(m.description).toMatch(/Chaitali Shah/)
      expect(m.keywords).toMatch(/Chaitali Shah/)
    }
  })

  it('an unknown address falls back to the home page tags', () => {
    const m = metaForPath('/no-such-page')
    expect(m.known).toBe(false)
    expect(m.canonical).toBe(`${SITE_URL}/`)
  })
})

describe('structured data and head tags', () => {
  it('every page has valid JSON-LD with the person, the organisation and the website', () => {
    for (const r of routes) {
      const html = renderHead(metaForPath(r))
      const json = html.match(/<script type="application\/ld\+json" id="ld-json">(.*)<\/script>/)[1]
      const data = JSON.parse(json)
      const types = data['@graph'].map((n) => n['@type'])
      expect(types).toEqual(expect.arrayContaining(['Person', 'EducationalOrganization', 'WebSite']))
      expect(data['@graph'].find((n) => n['@type'] === 'Person').alternateName).toContain('Chaitali Shah')
      if (r !== '/') expect(types).toContain('BreadcrumbList')
    }
  })

  it('video pages have a breadcrumb of home, series, the series and the video', () => {
    const s = seriesList[0]
    const m = metaForPath(`/series/${s.id}/${s.videos[0].n}`)
    const crumbs = m.jsonLd['@graph'].find((n) => n['@type'] === 'BreadcrumbList').itemListElement
    expect(crumbs.map((c) => c.position)).toEqual([1, 2, 3, 4])
    expect(crumbs[3].item).toBe(m.canonical)
  })

  it('head tags carry the social sharing data, and a 404 page is marked noindex with no canonical', () => {
    const head = renderHead(metaForPath('/reviews'))
    expect(head).toMatch(/<link rel="canonical" href="https:\/\/chaittalishahh\.com\/reviews\/">/)
    expect(head).toMatch(/og:image" content="https:\/\/chaittalishahh\.com\/og-image\.jpg"/)
    expect(head).toMatch(/twitter:card" content="summary_large_image"/)
    const gone = renderHead(metaForPath('/'), { noindex: true })
    expect(gone).toMatch(/content="noindex"/)
    expect(gone).not.toMatch(/rel="canonical"/)
  })

  it('text is escaped so a quote or < in a title cannot break the page', () => {
    const m = { ...metaForPath('/'), title: 'A "quoted" <b>title</b>', jsonLd: { x: '</script>' } }
    const head = renderHead(m)
    expect(head).toContain('A &quot;quoted&quot; &lt;b&gt;title&lt;/b&gt;')
    expect(head).not.toMatch(/<\/script>[^<]*<\/script>/)
  })
})
