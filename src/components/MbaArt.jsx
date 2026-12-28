// A drawn panel for the MBA card (there is no photo): sage gradient, graduation cap, leaves and type.
export default function MbaArt() {
  return (
    <svg className="mba-art" viewBox="0 0 800 600" role="img" aria-label="MBA in Human Resources" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="mba-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#59654f" />
          <stop offset="1" stopColor="#2a3124" />
        </linearGradient>
        <radialGradient id="mba-glow" cx="0.28" cy="0.2" r="0.8">
          <stop offset="0" stopColor="#c8ccbe" stopOpacity="0.5" />
          <stop offset="1" stopColor="#c8ccbe" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#mba-bg)" />
      <rect width="800" height="600" fill="url(#mba-glow)" />
      <g fill="none" stroke="#e6e9de" strokeOpacity="0.16" strokeWidth="2">
        <circle cx="690" cy="110" r="90" />
        <circle cx="690" cy="110" r="150" />
        <circle cx="690" cy="110" r="210" />
      </g>
      <g fill="#9da58e" fillOpacity="0.35">
        <path d="M70 560c10-60 50-100 110-120-10 60-50 100-110 120z" />
        <path d="M120 580c-5-50 15-95 60-125 10 50-10 95-60 125z" />
        <path d="M44 520c30-40 70-55 115-52-25 38-65 55-115 52z" />
      </g>
      <g transform="translate(400 215)">
        <path d="M0-78 150-18 0 42-150-18z" fill="#f6f7f2" />
        <path d="M-92 14v62c0 28 41 52 92 52s92-24 92-52V14L0 56z" fill="#e6e9de" />
        <path d="M-92 14 0 56l92-42v-30L0 26l-92-42z" fill="#c8ccbe" fillOpacity="0.55" />
        <path d="M150-18v100" stroke="#f6f7f2" strokeWidth="6" strokeLinecap="round" />
        <circle cx="150" cy="90" r="11" fill="#f6f7f2" />
        <path d="M143 98l-8 34M150 101v38M157 98l8 34" stroke="#f6f7f2" strokeWidth="5" strokeLinecap="round" />
      </g>
      <text x="400" y="452" textAnchor="middle" fill="#f6f7f2" style={{ font: '600 104px var(--fd)', letterSpacing: '0.04em' }}>
        MBA
      </text>
      <line x1="320" y1="482" x2="480" y2="482" stroke="#c8ccbe" strokeOpacity="0.7" strokeWidth="2" />
      <text x="400" y="526" textAnchor="middle" fill="#e6e9de" style={{ font: '700 24px var(--fb)', letterSpacing: '0.28em' }}>
        HUMAN RESOURCES
      </text>
    </svg>
  )
}
