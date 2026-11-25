import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Instagram, Menu, X } from 'lucide-react'
import { SpectrumArcs } from './SpectrumArcs'
import { SpectrumLogo } from './SpectrumLogo'
import { useContent } from '../context/ContentContext'
import type { Route } from '../hooks/useHashRoute'
import { EASE } from '../lib/motion'
import { INSTAGRAM_URL, JOIN_FORM_URL } from '../lib/links'

interface HeaderProps {
  route: Route
  navigate: (route: Route) => void
  onGoals: () => void
}

export function HeaderBrand({ light = true }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center">
      <SpectrumLogo light={light} compact />
    </span>
  )
}

export function Header({ route, navigate, onGoals }: HeaderProps) {
  const { content } = useContent()
  const [menuOpen, setMenuOpen] = useState(false)
  const reduced = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [route])

  useEffect(() => {
    if (!menuOpen) return
    const previousActive = document.activeElement
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus())
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }
      if (event.key !== 'Tab') return

      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (!dialogRef.current?.contains(active)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      if (previousActive instanceof HTMLElement) previousActive.focus()
    }
  }, [menuOpen])

  const deskLinks = [
    { label: 'Home', active: route === '/', action: () => navigate('/') },
    { label: 'Our Goals', active: false, action: onGoals },
    { label: 'Team Members', active: route === '/team', action: () => navigate('/team') },
    {
      label: 'Question Banks',
      active: route === '/questions',
      action: () => navigate('/questions'),
    },
  ]

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-red/30 bg-maroon text-paper/65">
        <div className="shell flex h-8 items-center justify-between gap-4 text-[9px] sm:text-[10px]">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red" />
            </span>
            <span className="font-medium uppercase tracking-[0.22em] text-paper/85" dir="ltr">
              Spectrum
            </span>
            <span className="hidden text-paper/20 sm:inline">/</span>
            <span className="hidden uppercase tracking-[0.18em] sm:inline" dir="ltr">
              From Binary to Beyond
            </span>
          </div>
          <span className="hidden tracking-[0.06em] sm:inline" dir="ltr">
            {content.site.university}
          </span>
          <span className="uppercase tracking-[0.2em] text-paper/45 sm:hidden" dir="ltr">
            BAU · Spectrum
          </span>
        </div>
      </div>

      <div className="border-b border-paper/10 bg-black/95 backdrop-blur-xl">
        <div className="shell flex h-[76px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Spectrum — Home"
            className="rounded-md transition-opacity duration-300 hover:opacity-80"
          >
            <HeaderBrand />
          </button>

          <nav aria-label="Main navigation" className="hidden lg:block">
            <div className="flex items-center gap-7">
              {deskLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.action}
                  aria-current={link.active ? 'page' : undefined}
                  className={`relative py-2 text-[13px] font-medium transition-colors duration-300 ${
                    link.active ? 'text-paper' : 'text-paper/55 hover:text-paper'
                  }`}
                >
                  {link.label}
                  {link.active && (
                    <motion.span
                      layoutId="header-active-line"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-red"
                      transition={
                        reduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                </button>
              ))}
            </div>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={JOIN_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group hidden !min-h-10 !rounded-lg !px-4 !py-2 !text-xs sm:inline-flex"
            >
              Join Spectrum
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Spectrum on Instagram"
              title="Spectrum on Instagram"
              className="hidden h-10 w-10 items-center justify-center rounded-lg border border-paper/15 text-paper/55 transition duration-300 hover:border-red hover:bg-maroon hover:text-paper lg:inline-flex"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.7} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-paper/15 bg-black text-paper transition hover:border-red hover:bg-maroon lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={dialogRef}
            id="mobile-navigation"
            className="fixed inset-0 z-[80] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <motion.div
              className="absolute inset-0 bg-black"
              initial={{ clipPath: 'circle(0% at 92% 6%)' }}
              animate={{ clipPath: 'circle(145% at 92% 6%)' }}
              exit={{ clipPath: 'circle(0% at 92% 6%)' }}
              transition={{ duration: reduced ? 0.01 : 0.58, ease: EASE }}
            />
            <div className="grain grain-light relative flex h-full flex-col overflow-y-auto text-paper">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(184,40,40,0.22),transparent_34%)]" />
              <SpectrumArcs className="pointer-events-none absolute -bottom-8 left-0 h-64 w-[420px] text-red/20" />

              <div className="shell relative z-10 flex h-[92px] shrink-0 items-center justify-between">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  aria-label="Spectrum — Home"
                >
                  <HeaderBrand light />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-paper/20 text-paper/80 transition hover:border-red hover:bg-maroon"
                >
                  <X className="h-5 w-5" strokeWidth={1.7} />
                </button>
              </div>

              <div className="shell relative z-10 flex flex-1 flex-col justify-center py-8">
                <nav aria-label="Mobile navigation">
                  {[
                    { label: 'Home', action: () => navigate('/') },
                    { label: 'Our Goals', action: onGoals },
                    { label: 'Team Members', action: () => navigate('/team') },
                    { label: 'Question Banks', action: () => navigate('/questions') },
                  ].map((link, index) => (
                    <motion.button
                      key={link.label}
                      type="button"
                      onClick={() => {
                        setMenuOpen(false)
                        link.action()
                      }}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: reduced ? 0 : 0.18 + index * 0.08,
                        duration: reduced ? 0.01 : 0.5,
                        ease: EASE,
                      }}
                      className="group flex w-full items-center justify-between gap-4 border-b border-paper/10 py-5 text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[10px] tracking-[0.2em] text-red">
                          {`0${index + 1}`}
                        </span>
                        <span className="font-display text-3xl font-medium tracking-[-0.03em] text-paper transition group-hover:text-red sm:text-4xl">
                          {link.label}
                        </span>
                      </span>
                      <ArrowRight className="h-5 w-5 text-paper/25 transition group-hover:translate-x-1 group-hover:text-red" />
                    </motion.button>
                  ))}
                </nav>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: reduced ? 0 : 0.45, duration: reduced ? 0.01 : 0.5 }}
                  className="mt-10 flex flex-col gap-6"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={JOIN_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="btn-primary group"
                    >
                      Join Spectrum
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Spectrum on Instagram"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-paper/20 text-paper/70 transition hover:border-red hover:bg-maroon hover:text-paper"
                    >
                      <Instagram className="h-5 w-5" strokeWidth={1.6} />
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-paper/10 pt-5">
                    <p className="text-xs leading-6 text-paper/45" dir="ltr">
                      {content.site.university}
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.22em] text-paper/30" dir="ltr">
                      Binary → Beyond
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
