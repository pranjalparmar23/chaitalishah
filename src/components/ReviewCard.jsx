export default function ReviewCard({ review }) {
  return (
    <article className="rcard">
      <span className="stars" aria-label="5 stars">
        ★★★★★
      </span>
      <p className="rt">“{review.t}”</p>
      <footer>
        <b>{review.n}</b>
        <small>{review.w}</small>
      </footer>
    </article>
  )
}
