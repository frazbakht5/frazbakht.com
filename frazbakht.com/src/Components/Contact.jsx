import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { SiFiverr, SiUpwork } from 'react-icons/si'
import {
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiCheckCircle,
  HiExclamationTriangle,
  HiPaperAirplane,
  HiArrowTopRightOnSquare,
} from 'react-icons/hi2'
import SectionHeading from './ui/SectionHeading'
import GlassCard from './ui/GlassCard'
import Reveal from './ui/Reveal'
import { site } from '../data/site'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || site.email

const isConfigured = [SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY].every(
  (v) => v && !String(v).startsWith('YOUR_'),
)

// `color: null` → icon inherits currentColor (so GitHub works in light + dark)
const SOCIALS = [
  { Icon: SiFiverr, href: site.links.fiverr, label: 'Fiverr', color: '#1DBF73' },
  { Icon: SiUpwork, href: site.links.upwork, label: 'Upwork', color: '#14A800' },
  { Icon: FaLinkedinIn, href: site.links.linkedin, label: 'LinkedIn', color: '#0A66C2' },
  { Icon: FaGithub, href: site.links.github, label: 'GitHub', color: null },
]

const inputClass =
  'w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-fg placeholder-fg-subtle outline-none transition-all focus:border-brand focus:bg-surface-2 focus:ring-2 focus:ring-brand/30'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | success | error | fallback

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = formRef.current
    if (form.elements._honey?.value) return // honeypot

    if (!isConfigured) {
      const name = form.from_name.value
      const email = form.reply_to.value
      const subject = form.subject.value || 'Project inquiry'
      const message = form.message.value
      const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`
      setStatus('fallback')
      return
    }

    try {
      setStatus('sending')
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY })
      setStatus('success')
      form.reset()
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's build something great together"
          subtitle="Have a project in mind or just want to say hi? Tell me about it and I'll get back to you within 24 hours."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: details */}
          <Reveal className="flex flex-col gap-6">
            <p className="text-lg leading-relaxed text-fg-muted">
              I&apos;m currently{' '}
              <span className="font-semibold text-emerald-600 dark:text-emerald-300">
                available for new projects
              </span>
              . Whether you need a full product built or an extra pair of expert hands, let&apos;s
              talk.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-2"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface text-brand">
                  <HiOutlineEnvelope className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-fg-subtle">Email</span>
                  <span className="block text-sm font-medium text-fg">{CONTACT_EMAIL}</span>
                </span>
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface text-brand">
                  <HiOutlineMapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wide text-fg-subtle">Location</span>
                  <span className="block text-sm font-medium text-fg">{site.location}</span>
                </span>
              </div>
            </div>

            <div>
              <span className="text-xs font-medium uppercase tracking-widest text-fg-subtle">Find me on</span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SOCIALS.map(({ Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:text-fg"
                  >
                    <Icon className="h-5 w-5" style={color ? { color } : undefined} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <GlassCard strong className="p-6 sm:p-8">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="from_name" className="mb-1.5 block text-sm font-medium text-fg-muted">
                      Name
                    </label>
                    <input id="from_name" name="from_name" type="text" required placeholder="Jane Doe" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="reply_to" className="mb-1.5 block text-sm font-medium text-fg-muted">
                      Email
                    </label>
                    <input id="reply_to" name="reply_to" type="email" required placeholder="jane@company.com" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-fg-muted">
                    Subject
                  </label>
                  <input id="subject" name="subject" type="text" placeholder="New web app project" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-fg-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me a bit about your project, timeline and budget…"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand via-fuchsia-500 to-brand-2 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-6px_rgba(124,58,237,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-6px_rgba(8,145,178,0.45)] disabled:pointer-events-none disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message <HiPaperAirplane className="h-4 w-4" />
                    </>
                  )}
                </button>

                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <StatusNote key="ok" tone="ok">
                      <HiCheckCircle className="h-5 w-5 shrink-0" />
                      Thanks! Your message has been sent — I&apos;ll reply within 24 hours.
                    </StatusNote>
                  )}
                  {status === 'error' && (
                    <StatusNote key="err" tone="err">
                      <HiExclamationTriangle className="h-5 w-5 shrink-0" />
                      Something went wrong. Please email me directly at {CONTACT_EMAIL}.
                    </StatusNote>
                  )}
                  {status === 'fallback' && (
                    <StatusNote key="fb" tone="info">
                      <HiArrowTopRightOnSquare className="h-5 w-5 shrink-0" />
                      Opening your email app… if nothing happens, email {CONTACT_EMAIL}.
                    </StatusNote>
                  )}
                </AnimatePresence>

                {!isConfigured && (
                  <p className="text-center text-xs text-fg-subtle">
                    Tip: add your EmailJS keys to <code className="text-fg-muted">.env</code> to
                    receive messages here directly.
                  </p>
                )}
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function StatusNote({ tone, children }) {
  const tones = {
    ok: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200',
    err: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-200',
    info: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-200',
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm ${tones[tone]}`}
    >
      {children}
    </motion.div>
  )
}
