import Icon from './Icon.jsx'

// Section label pill: a small icon chip plus an inviting name.
export default function Badge({ icon, children }) {
  return (
    <span className="badge pill">
      <span className="bi">
        <Icon name={icon} />
      </span>
      {children}
    </span>
  )
}
