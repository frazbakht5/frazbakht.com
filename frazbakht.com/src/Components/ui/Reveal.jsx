import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Scroll-triggered reveal. Fades + slides its children up when they enter
 * the viewport. Honors prefers-reduced-motion automatically via Framer Motion
 * (transitions collapse to ~0 thanks to the global reduced-motion CSS).
 */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  duration = 0.7,
  className = '',
  as = 'div',
  once = true,
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

/** Container that staggers the entrance of its direct Reveal/motion children. */
export function StaggerGroup({ children, className = '', delayChildren = 0.08, stagger = 0.09 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-70px' }}
      variants={{
        hidden: {},
        show: { transition: { delayChildren, staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  )
}

export const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}
