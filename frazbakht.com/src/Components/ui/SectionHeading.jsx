import Reveal from './Reveal'
import OrbAnchor from './OrbAnchor'

/** Eyebrow chip + gradient title + optional subtitle. Doubles as an orb anchor. */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const centered = align === 'center'
  return (
    <OrbAnchor
      className={`max-w-2xl ${centered ? 'mx-auto' : ''}`}
      innerClassName={`flex flex-col gap-4 ${centered ? 'items-center text-center' : 'items-start text-left'}`}
    >
      {eyebrow && (
        <Reveal
          as="span"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-fg-muted backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand to-brand-2" />
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h2" delay={0.06} className="text-balance text-3xl font-bold leading-tight text-fg sm:text-4xl md:text-[2.7rem]">
        {title}
      </Reveal>
      {subtitle && (
        <Reveal delay={0.12} className="text-pretty text-base leading-relaxed text-fg-muted sm:text-lg">
          {subtitle}
        </Reveal>
      )}
    </OrbAnchor>
  )
}
