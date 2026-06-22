import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './ui/SectionHeading'
import ProjectCard from './ProjectCard'
import { projects, categories } from '../data/projects'

export default function Projects({ onOpen }) {
  const [cat, setCat] = useState('All')
  const filtered = cat === 'All' ? projects : projects.filter((p) => p.tags.includes(cat))

  return (
    <section id="work" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that shipped & scaled"
          subtitle="A selection of real-world MERN applications I've designed and built. Click any project for the full case study, screenshots and a live preview."
        />

        {/* Filter tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className="relative rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors"
            >
              {cat === c && (
                <motion.span
                  layoutId="catPill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-brand-2"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className={`relative z-10 ${cat === c ? 'text-white' : 'text-fg-muted hover:text-fg'}`}>
                {c}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} onOpen={() => onOpen(project)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
