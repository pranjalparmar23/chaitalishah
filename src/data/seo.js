// Search and social-sharing text for every page. Plain data, no imports, so the build script can read it.
export const SITE_URL = 'https://chaittalishahh.com'
export const SITE_NAME = 'Chaittali Shahh'
export const TITLE_SUFFIX = 'Chaittali Shahh - Baby Brain Coach'
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`
export const OG_IMAGE_ALT = 'Chaittali Shahh, Baby Brain Coach and founder of Right Brainy Tots'

// Her name is written both ways by parents, so both spellings appear in descriptions and keywords.
export const BASE_KEYWORDS = [
  'Chaittali Shahh',
  'Chaitali Shah',
  'Chaittali Shah',
  'Right Brainy Tots',
  'baby brain development',
  'brain development for children',
  'right brain education',
  'Garbha Sanskar',
]

export const PAGES = {
  '/': {
    title: `${TITLE_SUFFIX} | Right Brainy Tots`,
    h1: 'Chaittali Shahh, Baby Brain Coach',
    description:
      'Chaittali Shahh (Chaitali Shah), baby brain coach and founder of Right Brainy Tots. A 7-pillar plan: 15 minutes a day of whole-child brain development at home.',
    keywords: ['7 pillars of brain development', '15 minute daily ritual', 'baby brain coach'],
    breadcrumb: null,
  },
  '/about': {
    title: `About Chaittali Shahh - Baby Brain Coach`,
    h1: 'About Chaittali Shahh',
    description:
      'Meet Chaittali Shahh (Chaitali Shah): MBA in HR turned baby brain coach, Garbha Sanskar trainer, memory sports arbiter and founder of Right Brainy Tots.',
    keywords: ['about Chaittali Shahh', 'Garbha Sanskar trainer', 'memory sports arbiter', 'pregnancy to 9 years roadmap'],
    breadcrumb: 'About',
  },
  '/series': {
    title: `Brain Development Videos | ${TITLE_SUFFIX}`,
    h1: 'Brain development video series',
    description:
      'Short videos by Chaittali Shahh (Chaitali Shah) on how a child’s brain grows: the Brain Development Series and the 0-9 Months Video Series.',
    keywords: ['brain development videos', 'baby development reels', '0-9 months activities'],
    breadcrumb: 'Series',
  },
  '/achievements': {
    title: `Achievements and Awards | ${TITLE_SUFFIX}`,
    h1: 'Achievements of Chaittali Shahh',
    description:
      'Achievements of Chaittali Shahh (Chaitali Shah): World and National Memory Championship arbiter, Garbha Sanskar and phonics certificates, her Brain Carnival.',
    keywords: ['World Memory Championship arbiter', 'National Memory Championship', 'Brain Carnival', 'Memory Sports Federation of India'],
    breadcrumb: 'Achievements',
  },
  '/reviews': {
    title: `Parent Reviews | ${TITLE_SUFFIX}`,
    h1: 'What parents say',
    description:
      'What parents say about Chaittali Shahh (Chaitali Shah) and Right Brainy Tots: written reviews from families whose children learn with her.',
    keywords: ['Right Brainy Tots reviews', 'parent reviews', 'brain development classes reviews'],
    breadcrumb: 'Reviews',
  },
  '/blog': {
    title: `Blog | ${TITLE_SUFFIX}`,
    h1: 'Chaittali’s blog',
    description:
      'Blog posts by Chaittali Shahh (Chaitali Shah): right brain education, personal growth, travel and more, each linked to its original on Blogspot.',
    keywords: ['Chaittali Shahh blog', 'right brain education blog', 'Chaitali Shah blog'],
    breadcrumb: 'Blog',
  },
  '/privacy': {
    title: `Privacy Policy | ${TITLE_SUFFIX}`,
    h1: 'Privacy Policy',
    description: 'How chaittalishahh.com, the personal website of Chaittali Shah, uses the details you share through its contact form.',
    keywords: ['privacy policy'],
    breadcrumb: 'Privacy Policy',
  },
  '/terms': {
    title: `Terms of Use | ${TITLE_SUFFIX}`,
    h1: 'Terms of Use',
    description: 'The terms for using chaittalishahh.com, the personal website of Chaittali Shah.',
    keywords: ['terms of use'],
    breadcrumb: 'Terms of Use',
  },
}

// Cut text at a word boundary so descriptions stay within what search results show.
export function clip(text, max = 158) {
  const t = String(text).replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\- ]+$/, '') + '…'
}

export const canonicalFor = (path) => {
  const p = path.replace(/\/+$/, '')
  return p === '' ? `${SITE_URL}/` : `${SITE_URL}${p}/`
}
