// Marks its content as a docking point for the global ScrollOrb and adds a
// radial halo (in an isolated stacking context) so its content stays legible
// where the orb passes behind it. The halo is painted in the page-bg color, so
// it's invisible over the bare background and only masks the orb behind text.
//
//  - `soft`   (default): a faint wash sized with generous margins — fine for a
//    short heading, where it reads as a subtle glow.
//  - `strong`: for multi-line body copy. Higher coverage so the fully-opaque orb
//    core can't kill contrast, but kept semi-transparent (the orb still tints
//    through) and sized to hug its own block so it doesn't bleed onto and blank
//    out neighbouring text above/below it (e.g. the section subtitle).
const HALO_VARIANTS = {
  soft: {
    size: 'h-[200%] w-[130%]',
    style: {
      background: 'radial-gradient(ellipse at center, var(--color-bg) 32%, transparent 72%)',
      opacity: 0.62,
      filter: 'blur(10px)',
    },
  },
  strong: {
    size: 'h-[122%] w-[112%]',
    style: {
      background: 'radial-gradient(ellipse at center, var(--color-bg) 84%, transparent 100%)',
      opacity: 0.82,
      filter: 'blur(16px)',
    },
  },
}

export default function OrbAnchor({ children, className = '', innerClassName = '', strength = 'soft' }) {
  const variant = HALO_VARIANTS[strength] ?? HALO_VARIANTS.soft
  return (
    <div data-orb-anchor className={`relative isolate ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 -z-[1] -translate-x-1/2 -translate-y-1/2 ${variant.size}`}
        style={variant.style}
      />
      <div className={`relative ${innerClassName}`}>{children}</div>
    </div>
  )
}
