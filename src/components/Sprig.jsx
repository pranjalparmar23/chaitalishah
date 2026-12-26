// Decorative leaf sprig. The <symbol id="sprig"> is defined once in App.jsx.
export default function Sprig({ className = '', style }) {
  return (
    <svg className={`sprig ${className}`.trim()} style={style} aria-hidden="true">
      <use href="#sprig" />
    </svg>
  )
}
