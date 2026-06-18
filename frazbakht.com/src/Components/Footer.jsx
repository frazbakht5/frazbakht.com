import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { SiFiverr, SiUpwork } from 'react-icons/si'
import { HiArrowUp } from 'react-icons/hi2'
import { useScrollTo } from '../lib/smoothScroll'
import { site } from '../data/site'

const NAV = [
  { label: 'About', target: '#about' },
  { label: 'Work', target: '#work' },
  { label: 'Contact', target: '#contact' },
]

// color: null → inherit currentColor (GitHub icon adapts to the theme)
const SOCIALS = [
  { Icon: SiFiverr, href: site.links.fiverr, label: 'Fiverr', color: '#1DBF73' },
  { Icon: SiUpwork, href: site.links.upwork, label: 'Upwork', color: '#14A800' },
  { Icon: FaLinkedinIn, href: site.links.linkedin, label: 'LinkedIn', color: '#0A66C2' },
  { Icon: FaGithub, href: site.links.github, label: 'GitHub', color: null },
]

export default function Footer() {
  const { scrollTo } = useScrollTo()
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <button
              onClick={() => scrollTo('#home')}
              className="flex items-center gap-2.5 font-display text-lg font-bold text-fg"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand via-fuchsia-500 to-brand-2 text-white shadow-lg shadow-brand/30">
                F
              </span>
              Fraz<span className="text-gradient">.dev</span>
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              {site.role} with {site.yearsExperience}+ years building fast, scalable web
              applications. Available for freelance work worldwide.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-fg-subtle">Navigate</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((l) => (
                <li key={l.target}>
                  <button
                    onClick={() => scrollTo(l.target)}
                    className="text-sm text-fg-muted transition-colors hover:text-fg"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-fg-subtle">Connect</h4>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {SOCIALS.map(({ Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:text-fg"
                >
                  <Icon className="h-5 w-5" style={color ? { color } : undefined} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-fg-subtle">
            © {year} {site.name}. Built with React, Tailwind &amp; Framer Motion.
          </p>
          <button
            onClick={() => scrollTo('#home')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-subtle transition-colors hover:text-fg"
          >
            Back to top <HiArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
