const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-all duration-300 will-change-transform disabled:opacity-60 disabled:pointer-events-none'

const variants = {
  primary:
    'bg-gradient-to-r from-brand via-fuchsia-500 to-brand-2 text-white shadow-[0_10px_30px_-6px_rgba(124,58,237,0.5)] hover:shadow-[0_14px_40px_-6px_rgba(8,145,178,0.45)] hover:-translate-y-0.5',
  ghost: 'glass text-fg hover:-translate-y-0.5 hover:border-border-strong',
  outline:
    'border border-border text-fg-muted hover:border-border-strong hover:text-fg hover:-translate-y-0.5',
}

export default function Button({ as = 'button', variant = 'primary', className = '', children, ...rest }) {
  const Tag = as
  return (
    <Tag className={`${base} ${variants[variant] ?? variants.primary} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
