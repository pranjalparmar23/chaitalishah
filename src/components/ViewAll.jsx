import { Link } from 'react-router-dom'

export default function ViewAll({ to, children }) {
  return (
    <div className="more-row">
      <Link className="more" to={to}>
        {children} <span className="arr">→</span>
      </Link>
    </div>
  )
}
