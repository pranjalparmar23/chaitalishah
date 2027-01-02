// A plain title label for a video series (not a button): italic serif text between two thin rules.
export default function SeriesMark({ children, align = 'center' }) {
  return <p className={`seriesmark ${align}`}>{children}</p>
}
