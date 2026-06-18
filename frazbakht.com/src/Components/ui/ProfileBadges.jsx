import { SiFiverr, SiUpwork } from 'react-icons/si'

const basePill =
  'group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-fg backdrop-blur transition-all duration-300 hover:-translate-y-0.5'

export function FiverrBadge({ href, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${basePill} hover:border-[#1DBF73]/60 hover:shadow-[0_8px_24px_-8px_rgba(29,191,115,0.5)] ${className}`}
    >
      <SiFiverr className="h-5 w-5 text-[#1DBF73]" />
      Fiverr
      <span className="text-xs font-medium text-fg-subtle">5.0★</span>
    </a>
  )
}

export function UpworkBadge({ href, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${basePill} hover:border-[#14A800]/60 hover:shadow-[0_8px_24px_-8px_rgba(20,168,0,0.5)] ${className}`}
    >
      <SiUpwork className="h-5 w-5 text-[#14A800]" />
      Upwork
      <span className="text-xs font-medium text-fg-subtle">Top Rated</span>
    </a>
  )
}
