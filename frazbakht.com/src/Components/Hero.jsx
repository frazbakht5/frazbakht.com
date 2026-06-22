import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SiReact, SiNodedotjs, SiMongodb } from 'react-icons/si'
import { FaStar } from 'react-icons/fa6'
import { HiArrowDown, HiArrowUpRight } from 'react-icons/hi2'
import Button from './ui/Button'
import Marquee from './ui/Marquee'
import Counter from './ui/Counter'
import { useScrollTo } from '../lib/smoothScroll'
import { site, heroStack } from '../data/site'
import { FiverrBadge, UpworkBadge } from './ui/ProfileBadges'

const EASE = [0.22, 1, 0.36, 1]
const container = { hidden: {}, show: { transition: { delayChildren: 0.15, staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

export default function Hero() {
  const { scrollTo } = useScrollTo()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  // Drift the hero up and fade it out as you scroll past. Upward (negative) so it
  // exits the way the scroll is going — a downward drift fights the scroll and
  // reads as the content "coming back". Opacity is monotonic + clamped, so once
  // it's gone it stays gone.
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section id="home" ref={heroRef} className="relative flex min-h-screen items-center pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        {/* ── Left: pitch ─────────────────────────────── */}
        <motion.div style={{ y: contentY, opacity: contentOpacity }} variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-pulse-ring rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {site.availability}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] text-fg sm:text-5xl lg:text-6xl"
          >
            I build <span className="text-gradient">fast, scalable</span> web apps that grow your business.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-fg-muted sm:text-lg">
            {site.subheadline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Button onClick={() => scrollTo('#work')}>
              View my work <HiArrowDown className="h-4 w-4" />
            </Button>
            <Button variant="ghost" onClick={() => scrollTo('#contact')}>
              Hire me <HiArrowUpRight className="h-4 w-4" />
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-widest text-fg-subtle">Hire me on</span>
            <FiverrBadge href={site.links.fiverr} />
            <UpworkBadge href={site.links.upwork} />
          </motion.div>

          <motion.div variants={item} className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {site.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold text-fg sm:text-3xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs leading-tight text-fg-muted">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: orb anchor + floating chips (the orb itself is the global ScrollOrb) ── */}
        <div data-orb-anchor className="relative h-[320px] w-full sm:h-[440px] lg:h-[560px]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.9 }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Top-left */}
            <div className="absolute left-2 top-6">
              <div className="animate-float glass flex items-center gap-1.5 rounded-2xl px-4 py-3 text-sm [animation-delay:-2s]">
                <FaStar className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-semibold text-fg">5.0</span>
                <span className="text-fg-subtle">Top Rated</span>
              </div>
            </div>
            {/* Top-right — mirrors the top-left chip */}
            <div className="absolute right-2 top-6">
              <div className="animate-float glass rounded-2xl px-4 py-3 [animation-delay:-4s]">
                <div className="font-display text-xl font-bold text-fg">{site.yearsExperience}+ yrs</div>
                <div className="text-[11px] text-fg-subtle">Experience</div>
              </div>
            </div>
            {/* Bottom-center — anchors the symmetric triangle */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
              <div className="animate-float glass flex items-center gap-2 rounded-2xl px-4 py-3 [animation-delay:-1s]">
                <SiReact className="h-4 w-4" style={{ color: '#61DAFB' }} />
                <SiNodedotjs className="h-4 w-4" style={{ color: '#5FA04E' }} />
                <SiMongodb className="h-4 w-4" style={{ color: '#47A248' }} />
                <span className="text-xs font-semibold text-fg">MERN</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tech marquee — fades on the same scroll progress as the rest of the hero */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute inset-x-0 bottom-6 mx-auto hidden max-w-5xl px-5 md:block"
      >
        <Marquee
          items={heroStack}
          gap="gap-8"
          renderItem={(tech) => <span className="text-sm font-medium tracking-wide text-fg-subtle">{tech}</span>}
        />
      </motion.div>
    </section>
  )
}
