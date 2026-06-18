// Marks its content as a docking point for the global ScrollOrb and adds a soft
// radial halo (in an isolated stacking context) so the heading stays legible
// where the orb passes behind it.
const HALO_STYLE = {
  background: 'radial-gradient(ellipse at center, var(--color-bg) 32%, transparent 72%)',
  opacity: 0.62,
  filter: 'blur(10px)',
}

export default function OrbAnchor({ children, className = '', innerClassName = '' }) {
  return (
    <div data-orb-anchor className={`relative isolate ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-[1] h-[200%] w-[130%] -translate-x-1/2 -translate-y-1/2"
        style={HALO_STYLE}
      />
      <div className={`relative ${innerClassName}`}>{children}</div>
    </div>
  )
}
