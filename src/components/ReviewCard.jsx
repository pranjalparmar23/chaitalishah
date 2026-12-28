export default function ReviewCard({ review }) {
  return (
    <article className="rcard">
      <span className="rq" aria-hidden="true">
        “
      </span>
      <p className="rt">{review.t}</p>
      <footer>
        <b>{review.n}</b>
        <small>{review.w}</small>
      </footer>
    </article>
  )
}
