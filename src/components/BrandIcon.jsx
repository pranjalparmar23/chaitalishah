import { siInstagram, siFacebook, siX, siThreads, siPinterest, siYoutube, siWhatsapp } from 'simple-icons'

// LinkedIn is no longer shipped by simple-icons, so its mark is inlined here.
const LINKEDIN =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'

// Plain envelope (not a brand), for the email link.
const ENVELOPE = 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.6 2L12 12.6 19.4 7H4.6zM4 9.1V17h16V9.1l-8 6-8-6z'

const PATHS = {
  email: ENVELOPE,
  instagram: siInstagram.path,
  facebook: siFacebook.path,
  x: siX.path,
  threads: siThreads.path,
  pinterest: siPinterest.path,
  youtube: siYoutube.path,
  whatsapp: siWhatsapp.path,
  linkedin: LINKEDIN,
}

export default function BrandIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  )
}
