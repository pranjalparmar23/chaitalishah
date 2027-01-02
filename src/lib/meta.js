// One place that knows the title, description, canonical address and structured data of every page.
// The browser uses it to keep the tab title and meta tags right while you click around; the build uses it
// to write a real HTML file (with the same tags) for every address, so search engines see them without running JavaScript.
import { SITE_URL, SITE_NAME, TITLE_SUFFIX, OG_IMAGE, OG_IMAGE_ALT, BASE_KEYWORDS, PAGES, clip, canonicalFor } from '../data/seo.js'
import { seriesList } from '../data/series.js'
import { blogPosts } from '../data/blog.js'
import { brandPages, brandPath } from '../data/brands.js'
import { socials, CONTACT_EMAIL, WHATSAPP_NUMBER } from '../data/content.js'

const normalise = (path) => {
  const p = ('/' + String(path || '/')).replace(/\/{2,}/g, '/').replace(/\/+$/, '')
  return p === '' ? '/' : p
}

const PERSON_ID = `${SITE_URL}/#chaittali`
const ORG_ID = `${SITE_URL}/#right-brainy-tots`
const SITE_ID = `${SITE_URL}/#website`
const SAME_AS = socials.filter(([icon]) => !['email', 'whatsapp'].includes(icon)).map(([, , url]) => url)
const PHONE = WHATSAPP_NUMBER.replace(/[^+\d]/g, '')

function baseGraph() {
  return [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      alternateName: ['Chaitali Shah', 'Chaittali Shah'],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/chaittali-shahh.jpg`,
      jobTitle: 'Baby Brain Development Coach',
      description:
        'Baby brain development coach, Garbha Sanskar trainer and memory sports arbiter. Founder of Right Brainy Tots.',
      worksFor: { '@id': ORG_ID },
      knowsAbout: ['Early childhood brain development', 'Right brain education', 'Garbha Sanskar', 'Memory sports'],
      email: CONTACT_EMAIL,
      telephone: PHONE,
      sameAs: SAME_AS,
    },
    {
      '@type': 'EducationalOrganization',
      '@id': ORG_ID,
      name: 'Right Brainy Tots',
      alternateName: 'Right Brainy Tots® Pathway to Holistic Brain Development',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/right-brainy-tots-logo.jpg`,
      image: OG_IMAGE,
      description:
        'Brain development programmes for children, from pregnancy to 9 years, using a 7-pillar framework and 15 minutes of activities a day.',
      founder: { '@id': PERSON_ID },
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: CONTACT_EMAIL, telephone: PHONE },
      sameAs: SAME_AS,
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: `${SITE_URL}/`,
      name: TITLE_SUFFIX,
      alternateName: ['Chaitali Shah', 'Right Brainy Tots'],
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
  ]
}

function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: canonicalFor(path),
    })),
  }
}

function pageNode(type, canonical, title, description) {
  return {
    '@type': type,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': PERSON_ID },
    inLanguage: 'en',
    primaryImageOfPage: { '@type': 'ImageObject', url: OG_IMAGE },
  }
}

export function allRoutes() {
  const routes = ['/', '/about', '/series', '/achievements', '/reviews', '/blog', '/privacy', '/terms']
  for (const b of blogPosts) routes.push(`/blog/${b.slug}`)
  for (const b of brandPages) routes.push(brandPath(b))
  for (const s of seriesList) {
    routes.push(`/series/${s.id}`)
    for (const v of s.videos) routes.push(`/series/${s.id}/${v.n}`)
  }
  return routes
}

// Returns the search/social data for an address, or a fallback for the home page if the address is unknown.
export function metaForPath(rawPath) {
  const path = normalise(rawPath)
  const parts = path.split('/').filter(Boolean)
  let title, description, h1, keywords, crumbs, pageType = 'WebPage', known = true

  if (parts[0] === 'series' && parts[1]) {
    const series = seriesList.find((s) => s.id === parts[1])
    const video = series && parts[2] ? series.videos.find((v) => v.n === Number(parts[2])) : null
    if (series && !parts[2]) {
      title = `${series.name} | ${TITLE_SUFFIX}`
      h1 = series.name
      description = clip(
        `${series.blurb} ${series.videos.length} short videos by Chaittali Shahh (Chaitali Shah), each with a summary and description.`,
      )
      keywords = [series.short, `${series.short} videos`]
      crumbs = [['Series', '/series'], [series.short, path]]
      pageType = 'CollectionPage'
    } else if (series && video) {
      title = `${video.t} | ${SITE_NAME}`
      h1 = video.t
      description = clip(`${video.summary || video.d} ${series.short} video ${video.n} of ${series.videos.length} by Chaittali Shahh.`)
      keywords = [video.t, ...(video.tags || []), series.short]
      crumbs = [['Series', '/series'], [series.short, `/series/${series.id}`], [video.t, path]]
    } else known = false
  } else if (parts[0] === 'blog' && parts[1]) {
    const post = blogPosts.find((b) => b.slug === parts[1])
    if (post && parts.length === 2) {
      title = `${clip(post.title, 50)} | ${SITE_NAME}`
      h1 = post.title
      description = post.metaDescription || clip(`${post.excerpt} A blog post by Chaittali Shahh.`)
      keywords = [post.tag, 'Chaittali Shahh blog']
      crumbs = [['Blog', '/blog'], [clip(post.title, 50), path]]
      pageType = post.kind === 'feature' ? 'WebPage' : 'BlogPosting'
    } else known = false
  } else if (parts[0] === 'achievements' && parts[1] === 'brands' && parts[2]) {
    const brand = brandPages.find((b) => b.slug === parts[2])
    if (brand && parts.length === 3) {
      title = `${brand.name} collaborations | ${SITE_NAME}`
      h1 = brand.name
      description = clip(`${brand.name}: ${brand.blurb} Brand collaborations by Chaittali Shahh.`)
      keywords = [brand.name, `${brand.name} collaboration`]
      crumbs = [['Achievements', '/achievements'], [brand.name, path]]
      pageType = 'CollectionPage'
    } else known = false
  } else if (PAGES[path]) {
    ;({ title, description, h1, keywords } = PAGES[path])
    crumbs = PAGES[path].breadcrumb ? [[PAGES[path].breadcrumb, path]] : []
    if (path === '/about') pageType = 'AboutPage'
    if (path === '/series' || path === '/reviews' || path === '/blog') pageType = 'CollectionPage'
  } else known = false

  if (!known) return { ...metaForPath('/'), known: false }

  const canonical = canonicalFor(path)
  const graph = baseGraph()
  const node = pageNode(pageType, canonical, title, description)
  if (pageType === 'BlogPosting') Object.assign(node, { headline: h1, author: { '@id': PERSON_ID } })
  graph.push(node)
  if (crumbs.length) graph.push(breadcrumb([['Home', '/'], ...crumbs]))

  return {
    path,
    known: true,
    title,
    description,
    h1,
    keywords: [...new Set([...(keywords || []), ...BASE_KEYWORDS])].join(', '),
    canonical,
    image: OG_IMAGE,
    imageAlt: OG_IMAGE_ALT,
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The tags that go inside <head> for a page (used by the build; applyMeta below does the same in the browser).
export function renderHead(m, { noindex = false } = {}) {
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<meta name="keywords" content="${esc(m.keywords)}">`,
    `<meta name="robots" content="${noindex ? 'noindex' : 'index,follow,max-image-preview:large'}">`,
    noindex ? '' : `<link rel="canonical" href="${esc(m.canonical)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${esc(m.canonical)}">`,
    `<meta property="og:image" content="${esc(m.image)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(m.title)}">`,
    `<meta name="twitter:description" content="${esc(m.description)}">`,
    `<meta name="twitter:image" content="${esc(m.image)}">`,
    `<meta name="twitter:image:alt" content="${esc(m.imageAlt)}">`,
    `<script type="application/ld+json" id="ld-json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
  return tags.filter(Boolean).join('\n')
}

// Plain-text version of the page for visitors and crawlers that do not run JavaScript. The app replaces it on load.
export function renderFallbackBody(m, nav) {
  const links = nav.map(([label, path]) => `<li><a href="${esc(path)}">${esc(label)}</a></li>`).join('')
  return `<header><nav aria-label="Main"><ul>${links}</ul></nav></header><main><h1>${esc(m.h1)}</h1><p>${esc(m.description)}</p></main>`
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

// Keeps the tab title and meta tags right when someone clicks to another page without a reload.
export function applyMeta(m) {
  document.title = m.title
  setMeta('name', 'description', m.description)
  setMeta('name', 'keywords', m.keywords)
  setMeta('property', 'og:title', m.title)
  setMeta('property', 'og:description', m.description)
  setMeta('property', 'og:url', m.canonical)
  setMeta('name', 'twitter:title', m.title)
  setMeta('name', 'twitter:description', m.description)
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', m.canonical)
  let ld = document.getElementById('ld-json')
  if (!ld) {
    ld = document.createElement('script')
    ld.type = 'application/ld+json'
    ld.id = 'ld-json'
    document.head.appendChild(ld)
  }
  ld.textContent = JSON.stringify(m.jsonLd)
}
