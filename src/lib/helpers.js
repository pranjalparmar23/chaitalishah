import { covers } from '../data/content.js'

export const pad = (n) => String(n).padStart(2, '0')

// CSS custom properties consumed by .cover and .player
export function coverStyle(i) {
  const c = covers[i % covers.length]
  return { '--a': c[0], '--b': c[1], '--c': c[2] }
}
