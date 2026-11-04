import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Instagram,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { JoinForm } from '../components/JoinForm'
import { SpectrumArcs } from '../components/SpectrumArcs'
import { SpectrumMark } from '../components/SpectrumLogo'
import { INSTAGRAM_URL } from '../lib/links'
import { EASE } from '../lib/motion'
import type { Route } from '../hooks/useHashRoute'

interface JoinProps {
  navigate: (route: Route) => void
}

const APPLY_POINTS = [
  'Open to students from every major at BAU.',
  'No prior team experience is required.',
  'Use an email address you check regularly.',
]

const NEXT_STEPS = [
  {
    icon: Mail,
    title: 'We review your application',
    text: 'The leadership team reads every submission carefully.',
  },
  {
    icon: Users,
    title: 'We reach out by email',
    text: 'Shortlisted applicants are invited to a short conversation.',
  },
  {
    icon: Sparkles,
    title: 'You meet the team',
    text: 'Find your team, start training, and grow with us.',
  },
]

export function Join({ navigate }: JoinProps) {
  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-8 sm:pt-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-caramel/10 blur-[110px]" />
          <div className="absolute right-0 top-32 h-64 w-64 bg-dots opacity-40" />
        </div>

        <div className="shell relative">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 font-latin text-[11px] text-ink/45"
          >
            <button
              type="button"
              onClick={() => navigate('/')}
              className="transition hover:text-espresso"
            >
              Home
            </button>
            <span className="text-ink/40">/</span>
            <span className="text-caramel-dark">Join Spectrum</span>
          </nav>

          <div className="grain grain-light relative overflow-hidden rounded-[2.25rem] border border-cream/10 bg-espresso text-cream shadow-warm sm:rounded-[2.75rem]">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.055]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #F7EFE3 1px, transparent 1px), linear-gradient(to bottom, #F7EFE3 1px, transparent 1px)',
                backgroundSize: '58px 58px',
              }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_30%,rgba(213,161,106,0.2),transparent_50%)]" />
            <SpectrumArcs className="pointer-events-none absolute -bottom-16 -left-10 h-72 w-[460px] text-cream/10 sm:h-80 sm:w-[560px]" />

            <div className="relative grid gap-10 px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-center lg:px-14 lg:py-16">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="max-w-2xl"
              >
                <span className="inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-cream/5 px-4 py-2 text-[10px] font-medium tracking-[0.16em] text-cream/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-caramel-light" />
                  Join Spectrum
                  <span className="text-cream/25">/</span>
                  <span className="font-latin" dir="ltr">
                    SPC MEMBERSHIP
                  </span>
                </span>
                <h1 className="mt-6 font-display text-[clamp(2.1rem,4.6vw,3.7rem)] font-semibold leading-[1.2] text-cream">
                  Join <span className="text-caramel-light">Spectrum</span>
                </h1>
                <p className="mt-5 max-w-xl text-[15px] leading-8 text-cream/60">
                  Become part of a multidisciplinary student team where every
                  major adds a different color. Tell us who you are, what you are
                  curious about, and where you want to grow.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-2.5">
                  {['Open to all majors', 'Training included', 'Reply by email'].map(
                    (item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 rounded-full border border-cream/10 bg-cream/[0.06] px-3.5 py-1.5 text-[10px] text-cream/60"
                      >
                        <Check className="h-3 w-3 text-caramel-light" strokeWidth={2.2} />
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
                className="relative hidden h-56 w-56 shrink-0 items-center justify-center lg:flex xl:h-64 xl:w-64"
                aria-hidden="true"
              >
                <div className="absolute inset-0 rounded-full border border-cream/[0.08]" />
                <div className="absolute inset-5 rounded-full border border-dashed border-cream/[0.12]" />
                <div className="absolute inset-12 rounded-full bg-caramel/15 blur-2xl" />
                <SpectrumMark className="relative h-24 w-24 xl:h-28 xl:w-28" />
                <span className="absolute -left-2 top-10 h-1.5 w-1.5 rounded-full bg-caramel-light shadow-[0_0_18px_rgba(213,161,106,0.9)]" />
                <span className="absolute bottom-6 right-2 h-1 w-1 rounded-full bg-cream/35" />
                <span
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-latin text-[8px] uppercase tracking-[0.32em] text-cream/30"
                  dir="ltr"
                >
                  Apply · Grow · Belong
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden pb-20 pt-4 sm:pb-24"
        aria-labelledby="application-heading"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute right-[-10%] top-1/3 h-96 w-96 rounded-full bg-dune/25 blur-[120px]" />
        </div>

        <div className="shell relative">
          <h2 id="application-heading" className="sr-only">
            Spectrum membership application
          </h2>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_330px] xl:grid-cols-[minmax(0,1fr)_360px]">
            <JoinForm navigate={navigate} />

            <aside className="flex flex-col gap-5">
              <div className="rounded-[1.75rem] border border-espresso/10 bg-ivory/80 p-6 shadow-card">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-linen text-caramel-dark">
                  <Sparkles className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </span>
                <h2 className="mt-4 font-display text-lg text-espresso">Before you apply</h2>
                <ul className="mt-4 space-y-3">
                  {APPLY_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[12px] leading-6 text-ink/60"
                    >
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-caramel/10 text-caramel-dark">
                        <Check className="h-2.5 w-2.5" strokeWidth={2.4} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grain grain-light relative overflow-hidden rounded-[1.75rem] border border-espresso/10 bg-bark p-6 text-cream shadow-warm">
                <SpectrumArcs className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-64 text-cream/[0.06]" />
                <div className="relative">
                  <h2 className="font-display text-lg text-cream">What happens next</h2>
                  <ol className="mt-5 space-y-4">
                    {NEXT_STEPS.map((step, index) => (
                      <li key={step.title} className="relative flex gap-3.5">
                        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/10 bg-cream/[0.06] text-caramel-light">
                          <step.icon className="h-4 w-4" strokeWidth={1.7} />
                          {index < NEXT_STEPS.length - 1 && (
                            <span className="absolute left-1/2 top-full h-4 w-px -translate-x-1/2 bg-cream/10" />
                          )}
                        </span>
                        <span>
                          <span className="block text-[12px] font-semibold text-cream">
                            {step.title}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-6 text-cream/50">
                            {step.text}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-[1.75rem] border border-espresso/10 bg-ivory/80 p-5 shadow-card transition hover:border-caramel/35"
              >
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-linen text-caramel-dark">
                    <Instagram className="h-[18px] w-[18px]" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block text-[12px] font-semibold text-espresso">
                      Questions before applying?
                    </span>
                    <span className="mt-0.5 block text-[11px] text-ink/50">
                      Message us on Instagram
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <p className="flex items-start gap-2 px-1 text-[10px] leading-5 text-ink/40">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel-dark" strokeWidth={1.7} />
                Your details are sent over a secure connection and stored only for
                application review.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
