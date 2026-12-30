// Everything the assistant can say, as plain data. The chat window draws it (ChatAnswers.jsx) and the
// summary email to Chaittali reads it as text (toText), so the two can never drift apart.
// Only facts that are already on the website are used here.
//
// A message is a list of blocks:
//   { p: [...] }   a paragraph        { ul: [[...], ...] }  a bulleted list
//   { ol: [[...], ...] } a numbered list      { small: [...] }  a small print line
// and every [...] is a list of parts: a string, { b: 'bold' }, { label, to: '/path' } (page on this site)
// or { label, href: 'https://…' } (outside link).
import { BOOK_URL, CONTACT_EMAIL, HUB_PRICE, HUB_TERMS, HUB_URL, WHATSAPP_NUMBER, WHATSAPP_URL, site, socials } from '../data/content.js'
import { future } from '../data/about.js'

const b = (text) => ({ b: text })
const page = (label, to) => ({ label, to })
const out = (label, href) => ({ label, href })
const book = (label) => out(label, BOOK_URL)
const INSTAGRAM = socials.find(([id]) => id === 'instagram')[2]

const stageLine = (s) => [
  b(s.title),
  ` (${s.age}): ${s.d}`,
  s.status === 'building' ? ' This stage of the roadmap is still in development.' : '',
  ...(s.art === 'pregnancy'
    ? [' For now, expecting parents can join the Conscious Creation Hub course. ', b(HUB_PRICE), `. ${HUB_TERMS}. `, out('Join here →', HUB_URL)]
    : []),
]

export const ANSWERS = {
  greeting: () => [
    {
      p: [
        'Hi, lovely to meet you! I can tell you about the ',
        b('15-minute daily ritual'),
        ', the 7 pillars, the free clarity call, or Chaittali’s story. What would you like to know?',
      ],
    },
  ],
  help: () => [
    {
      p: ['I’m the Brainy Tots assistant. I can help with:'],
    },
    {
      ul: [
        ['the 15-minute daily ritual and the 7 pillars'],
        ['finding the right programme for your child’s age'],
        ['Chaittali’s story, achievements and parent reviews'],
        ['the video series, and booking a free 30-minute clarity call'],
      ],
    },
    { p: ['Just type your question, or tap one of the buttons below.'] },
  ],
  call: () => [
    {
      p: [
        'The free clarity call is ',
        b('30 minutes'),
        '. Chaittali learns about your child and your day, shows you where the gaps are across the 7 pillars, and gives you one activity to start with. If it feels right she will share how she can help, and if not, no problem at all.',
      ],
    },
    { p: [book('Book your free call →')] },
  ],
  pillars: () => [
    { p: ['The 7 pillars cover the whole child:'] },
    { ol: site.pillars.map((p) => [p]) },
    { p: ['The 15-minute daily ritual is built on them.'] },
  ],
  method: () => [
    {
      p: [
        'The ',
        b('15-minute daily ritual'),
        ' is a simple daily plan built on the 7 pillars. It runs as a 7-day plan that covers every pillar and resets every 7 days, so nothing gets missed and home never turns into a classroom.',
      ],
    },
  ],
  start: () => [
    {
      p: [
        'You don’t need to wait and you don’t need to look back. Chaittali’s advice to every parent is to start where your child is today. She also runs programs for parents of 0 to 3 year olds, and is a Certified Garbha Sanskar Trainer. A ',
        book('clarity call'),
        ' will match the plan to your child’s age.',
      ],
    },
  ],
  about: () => [
    {
      p: [
        'Chaittali Shahh is the founder of Right Brainy Tots®, a pathway to holistic brain development. She holds an MBA in HR (completed in 2015), has worked in brain development for 6+ years, and has trained 1,000+ children. Her journey began as a confused new mom with no plan. Read it all on the ',
        page('About page', '/about'),
        '.',
      ],
    },
  ],
  achievements: () => [
    {
      p: [
        'Chaittali is an Executive Member of the Memory Sports Federation of India. She has served as an Official Arbiter at the World Memory Championship (2023 to 2025) and the National Memory Championship (2024 to 2026), and is a Certified Garbha Sanskar Trainer. She also completed ClassMonitor’s Phonics Training Program (February 2024). See it all on the ',
        page('Achievements page', '/achievements'),
        '.',
      ],
    },
  ],
  series: () => [
    {
      p: [
        'The Series page has Chaittali’s 8-video Brain Development Series, from the intro to messy play, music and brain gym, plus the 14-video 0-9 Months Video Series, from tummy time and eye gazing to toys and flashcards. ',
        page('Browse the series', '/series'),
        ' or follow her on ',
        out('Instagram', INSTAGRAM),
        '.',
      ],
    },
  ],
  reviews: () => [
    {
      p: [
        'Parents talk about more curiosity, better concentration and children who look forward to their classes. Read their words on the ',
        page('Reviews page', '/reviews'),
        '.',
      ],
    },
  ],
  pricing: () => [
    {
      p: [
        'The clarity call with Chaittali is free (30 minutes). For expecting parents, Conscious Creation Hub is ',
        b(HUB_PRICE),
        `, a one-time payment that gives 9 months of access from the date of payment. `,
        out('Join here →', HUB_URL),
      ],
    },
    {
      p: [
        'I don’t have fees, batch dates or sign-up details for her other programmes here, and I don’t want to guess. The best way is a free 30-minute call where Chaittali can suggest what fits your child. ',
        book('Book it here →'),
      ],
    },
  ],
  contact: () => [
    {
      p: [
        'You can email Chaittali at ',
        out(CONTACT_EMAIL, `mailto:${CONTACT_EMAIL}`),
        ', message her on ',
        out(`WhatsApp (${WHATSAPP_NUMBER})`, WHATSAPP_URL),
        ' or ',
        out('Instagram', INSTAGRAM),
        ', or ',
        book('book a free 30-minute call'),
        '.',
      ],
    },
  ],
  formats: () => [
    {
      p: [
        'Chaittali has trained more than 1,000 children in total. 350 to 400 of them learned offline, in person, and the rest learned online. Her Early Brain Development programme (birth to 3 years) is a digital school for parents, so you can follow it from home. I don’t have class locations or timings here, so the free call is the best place to ask. ',
        book('Book it here →'),
      ],
    },
  ],
  carnival: () => [
    {
      p: [
        'The Brain Carnival is Chaittali’s way of giving back to Nagher Samaj, where she grew up. It’s a community event where children learn by playing and experimenting. It is her biggest offline event.',
      ],
    },
  ],
  thanks: () => [{ p: ['You’re welcome! Anything else I can help with?'] }],
  bye: () => [{ p: ['Thank you for stopping by! Whenever you’re ready, a free 30-minute call is one tap away. ', book('Book it here →')] }],
  programme: () => [
    {
      p: [
        'Happy to help you find it. ',
        b('How old is your child?'),
        ' Pick one below, or type an age like “4 years” or “18 months”. If you’re expecting, just say so.',
      ],
    },
  ],
  ageRetry: () => [
    {
      p: [
        'I didn’t catch that age. Pick one below, or type it like “4 years” or “18 months”. You can also ',
        book('book a free call'),
        ' and Chaittali will help you choose.',
      ],
    },
  ],
  programmes: () => [
    { p: ['Chaittali’s roadmap runs from pregnancy to 9 years:'] },
    { ul: future.stages.map((s) => [b(s.title), ` (${s.age})`, s.status === 'building' ? ', in development' : '']) },
    { p: ['Say “find the right programme” and I’ll match one to your child’s age. See it all on the ', page('About page', '/about'), '.'] },
  ],
  recommend: ({ data }) => {
    const picks = data.stages.map((i) => future.stages[i])
    if (!picks.length) {
      return [
        {
          p: [
            'That’s outside the ages I know about (pregnancy to 9 years). A free 30-minute call is the best way to talk it through with Chaittali. ',
            book('Book it here →'),
          ],
        },
      ]
    }
    return [
      { p: [data.a.kind === 'expecting' ? 'Congratulations! 🌿 For this stage:' : 'For that age, these fit best:'] },
      { ul: picks.map(stageLine) },
      { p: ['A free 30-minute call will match it to your child. ', book('Book it here →')] },
    ]
  },
  fallback: () => [
    {
      p: [
        'I’m not sure about that one. For anything personal to your child, a free 30-minute call with Chaittali is the best way. ',
        book('Book it here →'),
        ' You can also message her on ',
        out('WhatsApp', WHATSAPP_URL),
        '.',
      ],
    },
    { p: ['Or try one of the topics below.'] },
  ],
}

// Messages that are not answers to a question.
export const emailAsk = (collects) => [
  {
    p: [
      'Hi, I’m the Brainy Tots assistant 🌿',
      collects
        ? ' May I have your phone number or email id? Chaittali can then get in touch with you.'
        : ' May I have your phone number or email id? Then you can ask me anything below.',
    ],
  },
  ...(collects ? [{ small: ['Your phone number or email and what you ask here are shared with Chaittali.'] }] : []),
]

export const welcome = (lead = '') => [
  {
    p: [
      `${lead ? `${lead} ${lead.endsWith(',') ? 'ask' : 'Ask'}` : 'Ask'} me about the `,
      b('15-minute daily ritual'),
      ', the 7 pillars, or the free 30-minute clarity call.',
    ],
  },
]

const partText = (part) => {
  if (typeof part === 'string') return part
  if (part.b) return part.b
  if (part.href) return part.href.startsWith('mailto:') ? part.label : `${part.label} (${part.href})`
  return part.label
}
const line = (parts) => parts.map(partText).join('').replace(/\s+/g, ' ').trim()

// The same message as plain text, for the email to Chaittali.
export function toText(blocks) {
  return blocks
    .map((blk) => {
      if (blk.p || blk.small) return line(blk.p || blk.small)
      if (blk.ul) return blk.ul.map((i) => `- ${line(i)}`).join('\n')
      return blk.ol.map((i, n) => `${n + 1}. ${line(i)}`).join('\n')
    })
    .join('\n')
}

export function getAnswer(id, data) {
  return (ANSWERS[id] || ANSWERS.fallback)({ data })
}
