import Icon from './Icon.jsx'

// A reel from the Instagram "Pregnancy Series", shown with her own reel cover. Opens the reel in a new tab.
export default function PregnancyCard({ reel }) {
  return (
    <a className="pcard" href={reel.url} target="_blank" rel="noopener noreferrer" aria-label={`${reel.t}: watch on Instagram`}>
      <div className="pcover">
        <img src={reel.img} alt={`Reel cover: ${reel.cover}`} width="540" height="960" />
        <span className="pplay">
          <Icon name="play" />
        </span>
        {reel.main && <span className="pmain">Start here</span>}
      </div>
      <div className="sbody">
        <small>Pregnancy Series · Part {reel.n}</small>
        <h3>{reel.t}</h3>
        <p>{reel.d}</p>
        <span className="pwatch">
          Watch on Instagram <span className="arr">→</span>
        </span>
      </div>
    </a>
  )
}
