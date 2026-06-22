/** Frosted-glass surface. `strong` = more opaque (good for floating panels). */
export default function GlassCard({
  children,
  className = '',
  strong = false,
  glow = false,
  ...rest
}) {
  return (
    <div
      className={`${strong ? 'glass-strong' : 'glass'} ${glow ? 'glow-border' : ''} rounded-3xl ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
