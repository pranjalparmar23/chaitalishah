import Icon from './Icon.jsx'

// A video from an Instagram series, shown with its own cover. Opens the video in a new tab.
export default function PregnancyCard({ reel, series = 'Pregnancy Series' }) {
  return (
    <a className="pcard" href={reel.url} target="_blank" rel="noopener noreferrer" aria-label={`${reel.t}: watch on Instagram`}>
      <div className="pcover">
        <img src={reel.img} alt={`Video cover: ${reel.cover}`} width="540" height="752" />
        <span className="pplay">
          <Icon name="play" />
        </span>
      </div>
      <div className="sbody">
        <small>
          {series} · {reel.part || `Part ${reel.n}`}
        </small>
        <h3>{reel.t}</h3>
        <p>{reel.d}</p>
        <span className="pwatch">
          Watch on Instagram <span className="arr">→</span>
        </span>
      </div>
    </a>
  )
}
