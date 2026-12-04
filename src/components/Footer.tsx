import { ArrowRight, ArrowUpRight, Instagram } from 'lucide-react'
import { SpectrumLogo } from './SpectrumLogo'
import { SpectrumArcs } from './SpectrumArcs'
import { useContent } from '../context/ContentContext'
import type { Route } from '../hooks/useHashRoute'
import { INSTAGRAM_URL, JOIN_FORM_URL } from '../lib/links'

interface FooterProps {
  navigate: (route: Route) => void
  onGoals: () => void
}

export function Footer({ navigate, onGoals }: FooterProps) {
  const { content } = useContent()
  const year = new Date().getFullYear()

  return (
    <footer className="grain grain-light relative overflow-hidden border-t border-red/30 bg-black text-paper">
      <SpectrumArcs className="pointer-events-none absolute -left-24 bottom-0 h-[420px] w-[640px] text-red/[0.09]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-red to-transparent" />

      <div className="shell relative z-10 pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label="Spectrum — Home"
              className="rounded-md transition-opacity hover:opacity-85"
            >
              <SpectrumLogo light />
            </button>
            <p className="mt-6 max-w-sm text-sm leading-7 text-paper/55">
              A student team at {content.site.university}, bringing students
              from every major together to exchange experience, train side by
              side, and grow step by step.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Spectrum on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-paper/15 text-paper/60 transition hover:border-red hover:bg-maroon hover:text-paper"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.7} />
              </a>
              <a
                href={JOIN_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-2 rounded-lg bg-red px-4 py-2 text-[11px] font-semibold text-paper transition hover:bg-red-dark"
              >
                Join Spectrum
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
            <p
              className="mt-5 text-left text-[10px] uppercase tracking-[0.3em] text-red"
              dir="ltr"
            >
              {content.site.taglineEn}
            </p>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-paper/35">Explore</h2>
            <ul className="mt-5 space-y-3.5">
              {[
                { label: 'Home', action: () => navigate('/') },
                { label: 'Our Goals', action: onGoals },
                { label: 'Team Members', action: () => navigate('/team') },
                { label: 'Question Banks', action: () => navigate('/questions') },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={link.action}
                    className="group inline-flex items-center gap-2 text-sm text-paper/60 transition hover:text-red"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={JOIN_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-paper/60 transition hover:text-red"
                >
                  <span>Join Spectrum</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-paper/35">University</h2>
            <p className="mt-5 text-sm leading-7 text-paper/65" dir="ltr">
              {content.site.universityEn}
            </p>
            <p className="mt-2 text-xs leading-6 text-paper/35">Jordan · A multidisciplinary student community</p>
          </div>
        </div>

        <div className="mt-14 flex gap-1.5">
          <span className="h-1 w-16 rounded-full bg-red" />
          <span className="h-1 w-8 rounded-full bg-red-dark" />
          <span className="h-1 w-5 rounded-full bg-maroon" />
          <span className="h-1 w-3 rounded-full bg-red/30" />
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-red/20 pt-6 text-[11px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-1.5">
            <span dir="ltr">© {year} Spectrum</span>
            <span className="text-red/40">—</span>
            <span>All rights reserved.</span>
          </p>
          <p className="inline-flex items-center gap-2">
            Designed with passion at {content.site.universityEn}
            <ArrowUpRight className="h-3.5 w-3.5 text-red" />
          </p>
        </div>
      </div>

      <p
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none absolute inset-x-0 -bottom-[4vw] z-0 select-none whitespace-nowrap text-center text-[19vw] font-semibold uppercase leading-none tracking-[0.06em] text-red/[0.045]"
      >
        Spectrum
      </p>

      <div className="relative z-10 border-t border-red/20 bg-black/95 py-6 text-center">
        <div className="shell flex flex-col items-center justify-center gap-1">
          <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-paper/55">
            POWERED BY
          </span>
          <span className="font-display text-xs font-bold uppercase tracking-[0.26em] text-red sm:text-sm">
            ENGINEER ZAID
          </span>
        </div>
      </div>
    </footer>
  )
}
