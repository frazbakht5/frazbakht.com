import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Fixed, full-viewport backdrop. Soft pastel "aurora" blobs in light mode,
 * deeper neon in dark mode (via `dark:` utilities). Each blob parallaxes at a
 * different rate as the page scrolls (outer wrapper = parallax transform,
 * inner element = its own drift keyframes, so the two transforms don't fight).
 */
export default function Background() {
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-20%'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <motion.div style={{ y: y1 }} className="absolute -left-[10%] -top-[10%] h-[46vw] w-[46vw]">
        <div className="aurora-blob animate-aurora-1 h-full w-full bg-violet-300/70 dark:bg-violet-600/60" />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute -right-[12%] top-[6%] h-[42vw] w-[42vw]">
        <div className="aurora-blob animate-aurora-2 h-full w-full bg-sky-300/60 dark:bg-cyan-500/45" />
      </motion.div>
      <motion.div style={{ y: y3 }} className="absolute left-[22%] top-[52%] h-[40vw] w-[40vw]">
        <div className="aurora-blob animate-aurora-3 h-full w-full bg-fuchsia-300/60 dark:bg-fuchsia-600/45" />
      </motion.div>

      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-vignette" />
      <div className="noise absolute inset-0" />
    </div>
  )
}
