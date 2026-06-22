import { motion } from 'framer-motion'
import {
  HiCheck,
  HiSquares2X2,
  HiServerStack,
  HiSwatch,
  HiRocketLaunch,
  HiMapPin,
  HiClock,
  HiBriefcase,
  HiLanguage,
} from 'react-icons/hi2'
import SectionHeading from './ui/SectionHeading'
import OrbAnchor from './ui/OrbAnchor'
import GlassCard from './ui/GlassCard'
import TiltCard from './ui/TiltCard'
import Reveal, { StaggerGroup, itemVariants } from './ui/Reveal'
import { FiverrBadge, UpworkBadge } from './ui/ProfileBadges'
import { site, services, skillGroups } from '../data/site'

const SERVICE_ICONS = {
  stack: HiSquares2X2,
  api: HiServerStack,
  ui: HiSwatch,
  speed: HiRocketLaunch,
}

const STRENGTHS = [
  'Clean, maintainable, well-tested code',
  'Clear communication & on-time delivery',
  'Performance and security baked in',
  'Ownership from first commit to deploy',
]

const QUICK_FACTS = [
  { Icon: HiBriefcase, label: 'Experience', value: `${site.yearsExperience}+ years` },
  { Icon: HiMapPin, label: 'Location', value: site.location },
  { Icon: HiClock, label: 'Response time', value: 'Within 24 hours' },
  { Icon: HiLanguage, label: 'Languages', value: 'English (fluent)' },
]

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="About me"
          title="Turning complex problems into clean, shipped products"
          subtitle="I partner with founders and teams to design, build and ship web applications that are fast, reliable and genuinely enjoyable to use."
        />

        {/* Intro: bio + quick facts */}
        <div className="mt-16 grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
          {/* strong halo: the swaying orb passes directly behind this body copy,
              and the opaque core would otherwise make it unreadable in light mode. */}
          <OrbAnchor strength="strong">
            <Reveal className="space-y-5 text-base leading-relaxed text-fg-muted sm:text-lg">
              <p>
                I&apos;m {site.firstName}, a {site.role.toLowerCase()} with{' '}
                <span className="font-semibold text-fg">{site.yearsExperience}+ years</span> of
                experience building production web apps for startups, agencies and businesses around
                the world.
              </p>
              <p>
                I work across the whole stack — crafting responsive React front-ends, designing robust
                Node.js &amp; Express APIs, and modelling data in MongoDB — so you get one accountable
                partner who can take an idea from first sketch to a deployed, scalable product.
              </p>
              <ul className="grid gap-3 pt-2 sm:grid-cols-2">
                {STRENGTHS.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-base text-fg-muted">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-2">
                      <HiCheck className="h-3.5 w-3.5 text-white" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          </OrbAnchor>

          <Reveal delay={0.1}>
            <GlassCard strong className="p-6">
              <h3 className="font-display text-lg font-bold text-fg">Quick facts</h3>
              <dl className="mt-5 space-y-4">
                {QUICK_FACTS.map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border bg-surface text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="text-xs uppercase tracking-wide text-fg-subtle">{label}</dt>
                      <dd className="text-sm font-medium text-fg">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                <FiverrBadge href={site.links.fiverr} />
                <UpworkBadge href={site.links.upwork} />
              </div>
            </GlassCard>
          </Reveal>
        </div>

        {/* What I do */}
        <div className="mt-24">
          <div className="text-center">
            <OrbAnchor className="inline-block">
              <Reveal as="h3" className="font-display text-2xl font-bold text-fg">
                What I can do for you
              </Reveal>
            </OrbAnchor>
          </div>
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = SERVICE_ICONS[service.icon] ?? HiSquares2X2
              return (
                <motion.div key={service.title} variants={itemVariants}>
                  <TiltCard className="h-full">
                    <GlassCard glow className="h-full p-6 transition-transform duration-300">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand/30 to-brand-2/20 text-brand ring-1 ring-border">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h4 className="mt-5 font-display text-lg font-semibold text-fg">{service.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{service.desc}</p>
                    </GlassCard>
                  </TiltCard>
                </motion.div>
              )
            })}
          </StaggerGroup>
        </div>

        {/* Toolbox */}
        <div className="mt-24">
          <div className="text-center">
            <OrbAnchor className="inline-block">
              <Reveal as="h3" className="font-display text-2xl font-bold text-fg">
                My toolbox
              </Reveal>
            </OrbAnchor>
          </div>
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((grp) => (
              <motion.div key={grp.group} variants={itemVariants}>
                <GlassCard className="h-full p-6">
                  <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-fg-subtle">
                    {grp.group}
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {grp.skills.map(({ name, Icon, color }) => (
                      <span
                        key={name}
                        className="group inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-fg-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-2 hover:text-fg"
                      >
                        <Icon
                          className="h-3.5 w-3.5 opacity-80 transition-opacity group-hover:opacity-100"
                          style={{ color }}
                        />
                        {name}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  )
}
