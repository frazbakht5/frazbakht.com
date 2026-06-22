/**
 * Seamless infinite marquee. Renders the items twice and translates the track
 * by -50% so the loop is gapless. Pauses on hover. Pure CSS (see index.css).
 */
export default function Marquee({ items, renderItem, gap = 'gap-3', className = '' }) {
  return (
    <div className={`marquee relative overflow-hidden ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent" />
      <div className={`marquee-track ${gap} py-1`}>
        {[...items, ...items].map((item, i) => (
          <div key={i} className="shrink-0">
            {renderItem(item, i)}
          </div>
        ))}
      </div>
    </div>
  )
}
