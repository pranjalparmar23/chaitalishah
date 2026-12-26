import Icon from './Icon.jsx'
import { INSTAGRAM_REELS_URL } from '../data/content.js'

// A reel from the Instagram "Pregnancy Series". Opens the reel in a new tab.
export default function PregnancyCard({ reel }) {
  const href = reel.url || INSTAGRAM_REELS_URL
  return (
    <a className="pcard" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${reel.t}: watch on Instagram`}>
      <div className="pcover">
        <span className="plabel">Pregnancy Series</span>
        <span className="pplay">
          <Icon name="play" />
        </span>
        <span className="ptitle">{reel.cover}</span>
      </div>
      <div className="sbody">
        <small>Pregnancy Series · Instagram reel</small>
        <h3>{reel.t}</h3>
        <p>{reel.d}</p>
        <span className="pwatch">
          Watch on Instagram <span className="arr">→</span>
        </span>
      </div>
    </a>
  )
}
