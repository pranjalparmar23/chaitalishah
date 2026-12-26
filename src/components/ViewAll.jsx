import { Link } from 'react-router-dom'

export default function ViewAll({ to, children }) {
  return (
    <Link className="more" to={to}>
      {children} <span className="arr">→</span>
    </Link>
  )
}
