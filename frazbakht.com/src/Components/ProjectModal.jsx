import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub } from 'react-icons/fa6'
import {
  HiXMark,
  HiCheck,
  HiArrowTopRightOnSquare,
  HiCalendarDays,
  HiUser,
  HiTag,
} from 'react-icons/hi2'
import Button from './ui/Button'

const EASE = [0.22, 1, 0.36, 1]

const STORY = (p) => [
  { label: 'The challenge', body: p.problem, color: '#60a5fa' },
  { label: 'What I built', body: p.solution, color: '#22d3ee' },
  { label: 'The result', body: p.result, color: '#34d399' },
]

export default function ProjectModal({ project, onClose }) {
  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'gallery', label: `Screenshots (${project.screenshots.length})` },
    ...(project.liveUrl ? [{ key: 'live', label: 'Live preview' }] : []),
  ]
  const [tab, setTab] = useState('overview')
  const [shot, setShot] = useState(0)
  const [iframeLoaded, setIframeLoaded] = useState(false)

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 24 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="glass-strong flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
      >
        <div className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`} />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 pt-5 sm:px-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-fg sm:text-3xl">{project.title}</h3>
            <p className="mt-1 text-sm text-fg-muted sm:text-base">{project.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1">
                <HiUser className="h-3.5 w-3.5" /> {project.role}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1">
                <HiCalendarDays className="h-3.5 w-3.5" /> {project.year}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1">
                <HiTag className="h-3.5 w-3.5" /> {project.category}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-surface text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <HiXMark className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex gap-1 border-b border-border px-6 sm:px-8">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className="relative px-3 py-3 text-sm font-medium transition-colors"
            >
              <span className={tab === t.key ? 'text-fg' : 'text-fg-muted hover:text-fg'}>{t.label}</span>
              {tab === t.key && (
                <motion.span
                  layoutId="modalTab"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-brand to-brand-2"
                />
              )}
            </button>
          ))}
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          <AnimatePresence mode="wait">
            {/* ── Overview ── */}
            {tab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-8"
              >
                <p className="text-lg leading-relaxed text-fg">{project.summary}</p>

                <div className="grid grid-cols-3 gap-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl border border-border bg-surface p-4 text-center">
                      <div className="font-display text-xl font-bold text-gradient sm:text-2xl">{m.value}</div>
                      <div className="mt-1 text-[11px] leading-tight text-fg-subtle">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {STORY(project).map((s) => (
                    <div key={s.label} className="rounded-2xl border border-border bg-surface p-5">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-fg-muted">{s.label}</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-fg-muted">{s.body}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-fg">Key features</h4>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-fg-muted">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-2">
                          <HiCheck className="h-3.5 w-3.5 text-white" />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-base font-semibold text-fg">Tech stack</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── Gallery ── */}
            {tab === 'gallery' && (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="overflow-hidden rounded-2xl border border-border">
                  <img
                    src={project.screenshots[shot].src}
                    alt={project.screenshots[shot].caption}
                    className="w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-center text-sm text-fg-subtle">{project.screenshots[shot].caption}</p>
                <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-1">
                  {project.screenshots.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setShot(i)}
                      className={`relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        i === shot ? 'border-brand' : 'border-border opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={s.src} alt={s.caption} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ── Live preview ── */}
            {tab === 'live' && (
              <motion.div
                key="live"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className="overflow-hidden rounded-2xl border border-border bg-bg-soft">
                  <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
                    <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                    <div className="ml-2 flex-1 truncate rounded-md bg-bg-soft px-3 py-1 text-xs text-fg-subtle">
                      {project.liveUrl}
                    </div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-fg-muted hover:bg-surface-2 hover:text-fg"
                    >
                      Open <HiArrowTopRightOnSquare className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <div className="relative aspect-[16/10] w-full bg-bg-soft">
                    {!iframeLoaded && <div className="shimmer absolute inset-0" />}
                    <iframe
                      src={project.liveUrl}
                      title={`${project.title} live preview`}
                      loading="lazy"
                      onLoad={() => setIframeLoaded(true)}
                      referrerPolicy="no-referrer"
                      sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                      className="h-full w-full"
                    />
                  </div>
                </div>
                <p className="mt-3 text-center text-xs text-fg-subtle">
                  Some sites block embedding for security. If the preview stays blank, use the
                  &ldquo;Open&rdquo; button to view the live site in a new tab.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center gap-3 border-t border-border px-6 py-4 sm:px-8">
          {project.liveUrl && (
            <Button as="a" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit live site <HiArrowTopRightOnSquare className="h-4 w-4" />
            </Button>
          )}
          {project.repoUrl && (
            <Button as="a" variant="outline" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <FaGithub className="h-4 w-4" /> View code
            </Button>
          )}
          <button
            onClick={onClose}
            className="ml-auto text-sm font-medium text-fg-subtle transition-colors hover:text-fg"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
