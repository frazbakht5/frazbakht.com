import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { useScrollTo } from '../lib/smoothScroll'
import Button from './ui/Button'
import ThemeToggle from './ui/ThemeToggle'

const NAV_LINKS = [
  { label: 'About', target: '#about' },
  { label: 'Work', target: '#work' },
  { label: 'Contact', target: '#contact' },
]

export default function Navbar() {
  const { scrollTo } = useScrollTo()
  const { scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav link for whichever section is crossing the upper third of
  // the viewport, so the menu always reflects where you are on the page.
  useEffect(() => {
    const sections = ['home', 'about', 'work', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const go = (target) => {
    setOpen(false)
    scrollTo(target)
  }

  return (
    <>
      {/* Reading-progress bar pinned to the very top of the viewport */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left bg-gradient-to-r from-brand via-brand-soft to-brand-2"
      />
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed inset-x-0 top-0 z-50 pt-3"
      >
      <div className="mx-auto max-w-6xl px-4">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled ? 'glass-strong' : 'bg-transparent'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => go('#home')}
            className="group flex items-center gap-2.5 font-display text-lg font-bold text-fg"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand via-brand-soft to-brand-2 text-white shadow-lg shadow-brand/30 transition-transform duration-300 group-hover:scale-105">
              F
            </span>
            <span>
              Fraz<span className="text-gradient">.dev</span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.target
              return (
                <button
                  key={link.target}
                  onClick={() => go(link.target)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-fg' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gradient-to-r from-brand to-brand-2 transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button onClick={() => go('#contact')} className="hidden sm:inline-flex">
              Hire me
            </Button>
            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface text-fg md:hidden"
            >
              {open ? <HiXMark className="h-5 w-5" /> : <HiBars3 className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="mt-2 overflow-hidden rounded-2xl glass-strong md:hidden"
            >
              <div className="flex flex-col p-3">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.target}
                    onClick={() => go(link.target)}
                    aria-current={active === link.target ? 'page' : undefined}
                    className={`rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
                      active === link.target
                        ? 'bg-surface text-fg'
                        : 'text-fg-muted hover:bg-surface hover:text-fg'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <Button onClick={() => go('#contact')} className="mt-2 w-full">
                  Hire me
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </motion.header>
    </>
  )
}
