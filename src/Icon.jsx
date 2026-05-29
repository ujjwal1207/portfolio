import { getIcon } from './icons.js'

// Renders a brand/custom icon tinted to `color`. size in px.
export default function Icon({ name, color = 'currentColor', size = 24 }) {
  const ic = getIcon(name)
  if (!ic) return null
  if (ic.mode === 'stroke') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
        stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={ic.path} />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d={ic.path} />
    </svg>
  )
}
