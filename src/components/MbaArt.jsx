// A drawn panel for the MBA card (there is no photo): sage gradient, graduation cap, leaves and type.
export default function MbaArt() {
  return (
    <svg className="mba-art" viewBox="0 0 800 600" role="img" aria-label="MBA in Human Resources" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="mba-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--o700)' }} />
          <stop offset="1" style={{ stopColor: 'var(--ink)' }} />
        </linearGradient>
        <radialGradient id="mba-glow" cx="0.28" cy="0.2" r="0.8">
          <stop offset="0" stopOpacity="0.5" style={{ stopColor: 'var(--s200)' }} />
          <stop offset="1" stopOpacity="0" style={{ stopColor: 'var(--s200)' }} />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#mba-bg)" />
      <rect width="800" height="600" fill="url(#mba-glow)" />
      <g fill="none" strokeOpacity="0.16" strokeWidth="2" style={{ stroke: 'var(--s100)' }}>
        <circle cx="690" cy="110" r="90" />
        <circle cx="690" cy="110" r="150" />
        <circle cx="690" cy="110" r="210" />
      </g>
      <g fillOpacity="0.35" style={{ fill: 'var(--s400)' }}>
        <path d="M70 560c10-60 50-100 110-120-10 60-50 100-110 120z" />
        <path d="M120 580c-5-50 15-95 60-125 10 50-10 95-60 125z" />
        <path d="M44 520c30-40 70-55 115-52-25 38-65 55-115 52z" />
      </g>
      <g transform="translate(400 215)">
        <path d="M0-78 150-18 0 42-150-18z" style={{ fill: 'var(--bg)' }} />
        <path d="M-92 14v62c0 28 41 52 92 52s92-24 92-52V14L0 56z" style={{ fill: 'var(--s100)' }} />
        <path d="M-92 14 0 56l92-42v-30L0 26l-92-42z" fillOpacity="0.55" style={{ fill: 'var(--s200)' }} />
        <path d="M150-18v100" strokeWidth="6" strokeLinecap="round" style={{ stroke: 'var(--bg)' }} />
        <circle cx="150" cy="90" r="11" style={{ fill: 'var(--bg)' }} />
        <path d="M143 98l-8 34M150 101v38M157 98l8 34" strokeWidth="5" strokeLinecap="round" style={{ stroke: 'var(--bg)' }} />
      </g>
      <text x="400" y="452" textAnchor="middle" style={{ fill: 'var(--bg)', font: '600 104px var(--fd)', letterSpacing: '0.04em' }}>
        MBA
      </text>
      <line x1="320" y1="482" x2="480" y2="482" strokeOpacity="0.7" strokeWidth="2" style={{ stroke: 'var(--s200)' }} />
      <text x="400" y="526" textAnchor="middle" style={{ fill: 'var(--s100)', font: '700 24px var(--fb)', letterSpacing: '0.28em' }}>
        HUMAN RESOURCES
      </text>
    </svg>
  )
}
