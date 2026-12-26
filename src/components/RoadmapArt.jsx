// Small flat illustrations for the roadmap on the About page. They use the site's sage palette.
const ART = {
  pregnancy: (
    <>
      <path d="M86 54c8-6 20-6 28 0l12 62H74z" className="a-body" />
      <circle cx="109" cy="88" r="19" className="a-belly" />
      <circle cx="100" cy="34" r="14" className="a-skin" />
      <path d="M86 34c-2-16 30-18 28 0-4-8-24-8-28 0z" className="a-dark" />
      <circle cx="100" cy="17" r="6.5" className="a-dark" />
      <path d="M90 58c-6 14-2 24 16 28" className="a-arm" />
      <path d="M146 54c0-7 11-8 12-1 1-7 12-6 12 1 0 8-12 14-12 14s-12-6-12-14z" className="a-heart" />
      <path d="M38 118c0-30 6-52 20-70" className="a-stem" />
      <path d="M44 96c-12-2-18-10-18-18 12 0 18 8 18 18zM50 76c10-2 16-10 16-18-12 0-16 8-16 18zM41 108c10-4 16-12 16-18-12 2-16 10-16 18z" className="a-leaf" />
      <circle cx="170" cy="96" r="3" className="a-star" />
      <circle cx="26" cy="30" r="3" className="a-star" />
    </>
  ),
  newborn: (
    <>
      <path d="M30 112c10-24 30-30 70-30s60 6 70 30z" className="a-body" />
      <path d="M40 112c10-16 28-20 60-20s50 4 60 20z" className="a-soft" />
      <circle cx="100" cy="66" r="24" className="a-skin" />
      <path d="M76 62c2-18 14-26 24-26s22 8 24 26c-8-6-16-8-24-8s-16 2-24 8z" className="a-cap" />
      <circle cx="91" cy="70" r="2.4" className="a-dark" />
      <circle cx="109" cy="70" r="2.4" className="a-dark" />
      <path d="M94 79c4 3 8 3 12 0" className="a-line" />
      <path d="M160 30a18 18 0 1 0 14 28 14 14 0 1 1-14-28z" className="a-star" />
      <circle cx="40" cy="36" r="3" className="a-star" />
      <circle cx="58" cy="56" r="2" className="a-star" />
      <circle cx="142" cy="62" r="2" className="a-star" />
    </>
  ),
  toddler: (
    <>
      <rect x="48" y="86" width="42" height="42" rx="6" className="a-block1" />
      <rect x="92" y="86" width="42" height="42" rx="6" className="a-block2" />
      <rect x="70" y="42" width="42" height="42" rx="6" className="a-block3" />
      <text x="69" y="116" className="a-letter">A</text>
      <text x="113" y="116" className="a-letter">B</text>
      <text x="91" y="72" className="a-letter">C</text>
      <circle cx="160" cy="48" r="16" className="a-skin" />
      <path d="M146 44c2-12 10-16 16-15 8 1 12 8 12 16-6-4-10-5-14-5s-10 1-14 4z" className="a-dark" />
      <path d="M150 70c4-4 18-4 22 0l4 34h-30z" className="a-body" />
      <circle cx="30" cy="40" r="3" className="a-star" />
      <circle cx="42" cy="64" r="2" className="a-star" />
    </>
  ),
  learner: (
    <>
      <path d="M100 52c-14-10-36-10-56-4v70c20-6 42-6 56 4 14-10 36-10 56-4V48c-20-6-42-6-56 4z" className="a-body" />
      <path d="M100 52v70" className="a-line" />
      <path d="M56 70c12-3 24-3 34 2M56 86c12-3 24-3 34 2M56 102c12-3 24-3 34 2" className="a-line-soft" />
      <path d="M110 72c10-5 22-5 34-2" className="a-line-soft" />
      <circle cx="136" cy="96" r="14" className="a-brain" />
      <path d="M130 94c2-4 6-3 6 1s4 3 6 0M130 101c3 2 6 1 8-1" className="a-line" />
      <path d="M156 28l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM42 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" className="a-spark" />
      <circle cx="170" cy="70" r="3" className="a-star" />
    </>
  ),
  skills: (
    <>
      <rect x="36" y="98" width="36" height="30" rx="5" className="a-block1" />
      <rect x="82" y="76" width="36" height="52" rx="5" className="a-block2" />
      <rect x="128" y="54" width="36" height="74" rx="5" className="a-block3" />
      <path d="M146 18l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" className="a-spark" />
      <path d="M44 88l32-16 34-20" className="a-line-dash" />
      <circle cx="44" cy="88" r="4" className="a-star" />
      <circle cx="76" cy="72" r="4" className="a-star" />
      <circle cx="110" cy="52" r="4" className="a-star" />
    </>
  ),
}

export default function RoadmapArt({ name }) {
  return (
    <svg className="rm-art" viewBox="0 0 200 140" role="img" aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="128" rx="70" ry="7" className="a-ground" />
      {ART[name]}
    </svg>
  )
}
