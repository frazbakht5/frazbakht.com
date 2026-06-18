import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { SmoothScrollProvider } from './lib/smoothScroll'
import Background from './components/Background'
import Navbar from './components/Navbar'

// Lazy so three.js stays a separate chunk and never blocks first paint
const ScrollOrb = lazy(() => import('./components/ScrollOrb'))
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import ProjectModal from './components/ProjectModal'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <Background />
        {/* Persistent 3D orb that floats behind every section heading as you scroll */}
        <Suspense fallback={null}>
          <ScrollOrb />
        </Suspense>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects onOpen={setActiveProject} />
          <Contact />
        </main>
        <Footer />

        <AnimatePresence>
          {activeProject && (
            <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
          )}
        </AnimatePresence>
      </SmoothScrollProvider>
    </MotionConfig>
  )
}
