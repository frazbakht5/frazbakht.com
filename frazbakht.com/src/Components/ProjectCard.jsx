import { FaGithub } from 'react-icons/fa6'
import { HiArrowUpRight, HiArrowTopRightOnSquare, HiStar } from 'react-icons/hi2'
import GlassCard from './ui/GlassCard'
import TiltCard from './ui/TiltCard'

/** A single project card. Clicking anywhere (except the external links) opens the modal. */
export default function ProjectCard({ project, onOpen }) {
  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onOpen()
    }
  }

  return (
    <TiltCard max={5} className="h-full">
      <GlassCard
        glow
        role="button"
        tabIndex={0}
        aria-label={`Open case study: ${project.title}`}
        onClick={onOpen}
        onKeyDown={onKey}
        className="group flex h-full cursor-pointer flex-col overflow-hidden"
      >
        {/* Cover */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={project.screenshots[0].src}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${project.accent} opacity-25 mix-blend-overlay`} />
          {/* Neutral scrim keeps on-image text legible in both themes */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
            <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/20 px-2.5 py-1 text-xs font-semibold text-amber-100 backdrop-blur">
                <HiStar className="h-3.5 w-3.5" /> Featured
              </span>
            )}
          </div>
          <span className="absolute bottom-3 right-4 text-xs font-medium text-white/70">{project.year}</span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-bold text-fg">{project.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{project.tagline}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-medium text-fg-muted"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-medium text-fg-subtle">
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg transition-colors group-hover:text-brand">
              View case study
              <HiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <div className="flex items-center gap-1">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Open ${project.title} live site`}
                  className="grid h-8 w-8 place-items-center rounded-lg text-fg-subtle transition-colors hover:bg-surface hover:text-fg"
                >
                  <HiArrowTopRightOnSquare className="h-4 w-4" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Open ${project.title} source code`}
                  className="grid h-8 w-8 place-items-center rounded-lg text-fg-subtle transition-colors hover:bg-surface hover:text-fg"
                >
                  <FaGithub className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    </TiltCard>
  )
}
