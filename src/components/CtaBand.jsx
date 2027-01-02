import Sprig from './Sprig.jsx'
import Btn from './Btn.jsx'
import { WHATSAPP_URL, WHATSAPP_NUMBER } from '../data/content.js'

const INSTAGRAM = 'https://www.instagram.com/chaittali_shahh'

// Each page gets its own heading, text and buttons. Buttons: 'call', 'instagram', 'whatsapp' or { to, label } for a page.
const CTA_VARIANTS = {
  home: {
    title: 'Not sure where to start with your child?',
    text: 'Book a free 30-minute clarity call and leave with a simple plan that fits your child’s age.',
    buttons: ['call', 'instagram', 'whatsapp'],
  },
  achievements: {
    title: 'Want this for your child?',
    text: 'Chaittali has trained 1,000+ children, offline and online. Book a free 30-minute call to find the programme that fits your child’s age.',
    buttons: ['call', { to: '/series', label: 'Watch the series' }, 'whatsapp'],
  },
  blog: {
    title: 'Curious about your child’s brain development?',
    text: 'Chaittali shares simple daily activities for every age. Watch her video series, or book a free 30-minute call.',
    buttons: ['call', { to: '/series', label: 'Watch the series' }, 'whatsapp'],
  },
  reviews: {
    title: 'Have a question before you start?',
    text: 'Ask Chaittali anything about ages, formats or where to begin. Message her on WhatsApp or book a free 30-minute call.',
    buttons: ['whatsapp', 'call', 'instagram'],
  },
}

export default function CtaBand({ variant = 'home' }) {
  const v = CTA_VARIANTS[variant] || CTA_VARIANTS.home
  return (
    <section className="sec cta-sec">
      <div className="wrap">
        <div className="ctaband">
          <Sprig style={{ left: -30, bottom: -40, width: 220 }} />
          <h2 className="t-display">{v.title}</h2>
          <p className="t-lg">{v.text}</p>
          <div className="cta">
            {v.buttons.map((b, i) => {
              const primary = i === 0
              if (b === 'call') return <Btn key={b} kind={primary ? 'w' : 'gw'}>Book a Free Clarity Call</Btn>
              if (b === 'instagram') return <Btn key={b} kind={primary ? 'w' : 'gw'} href={INSTAGRAM}>Follow on Instagram</Btn>
              if (b === 'whatsapp')
                return (
                  <Btn key={b} kind={primary ? 'w' : 'gw'} href={WHATSAPP_URL}>
                    WhatsApp {WHATSAPP_NUMBER}
                  </Btn>
                )
              return <Btn key={b.to} kind={primary ? 'w' : 'gw'} to={b.to}>{b.label}</Btn>
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
