import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowRight,
  ArrowUpLeft,
  Fingerprint,
  Layers,
  Lightbulb,
  Users,
} from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { SpectrumMark } from '../components/SpectrumLogo'
import { SpectrumArcs } from '../components/SpectrumArcs'
import { SpectrumWave } from '../components/SpectrumWave'
import { GoalGlyph } from '../components/GoalGlyph'
import { Reveal } from '../components/Reveal'
import { getInitials } from '../lib/arabic'
import { JOIN_FORM_URL } from '../lib/links'
import { EASE, VIEWPORT } from '../lib/motion'
import type { Route } from '../hooks/useHashRoute'
import wordmarkLightUrl from '../assets/spectrum-wordmark-light.png'
import taglineUrl from '../assets/spectrum-tagline.png'

interface HomeProps {
  navigate: (route: Route) => void
  onGoals: () => void
}

const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
}

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
}

export function Home({ navigate, onGoals }: HomeProps) {
  const { content } = useContent()
  const { hero, goals, goalsSection, members, cta } = content
  const president = members.find((member) => member.tier === 'president')
  const reduced = useReducedMotion()

  useEffect(() => {
    if (window.sessionStorage.getItem('spectrum:scroll-target') !== 'goals') return
    window.sessionStorage.removeItem('spectrum:scroll-target')
    const timer = window.setTimeout(() => {
      document.getElementById('goals')?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      })
    }, reduced ? 0 : 420)
    return () => window.clearTimeout(timer)
  }, [reduced])

  return (
    <>
      <section className="grain grain-light relative overflow-hidden bg-black pb-16 pt-12 sm:pb-20 sm:pt-16 lg:min-h-[720px] lg:pb-24 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="red-grid absolute inset-0 opacity-70" />
          <div className="absolute -right-40 top-[-12%] h-[680px] w-[680px] rounded-full bg-red/15 blur-[150px]" />
          <div className="absolute -bottom-56 -left-40 h-[520px] w-[520px] rounded-full bg-maroon blur-[120px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red/60 to-transparent" />
        </div>

        <div className="shell relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-20">
            <motion.div
              variants={heroStagger}
              initial={reduced ? false : 'hidden'}
              animate="visible"
            >
              <motion.div variants={heroItem} className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-red/30 bg-red/10 px-4 py-2 text-[10px] font-medium text-paper/75 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-red shadow-[0_0_16px_rgba(184,40,40,0.9)]" />
                  {hero.badge}
                </span>
                <span className="text-[9px] uppercase tracking-[0.28em] text-paper/35" dir="ltr">
                  Spectrum · BAU
                </span>
              </motion.div>

              <motion.h1
                variants={heroItem}
                className="mt-7 font-display text-[clamp(3.5rem,7.2vw,7.2rem)] font-semibold uppercase leading-[0.88] tracking-[-0.075em] text-paper"
              >
                <span className="block">{hero.title}</span>
                <span className="mt-4 block text-[0.48em] font-medium normal-case leading-[1.05] tracking-[-0.045em] text-paper/68">
                  {hero.titleAccent}<span className="text-red">.</span>
                </span>
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-7 max-w-xl text-[15px] leading-8 text-paper/58 sm:text-base"
              >
                {hero.philosophy.idea}
              </motion.p>

              <motion.div variants={heroItem} className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={JOIN_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary group"
                >
                  {hero.primaryCta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <button type="button" onClick={onGoals} className="btn-ghost group">
                  {hero.secondaryCta}
                  <ArrowRight className="h-4 w-4 text-red transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>

              <motion.div
                variants={heroItem}
                className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-paper/10 pt-5 text-[10px] uppercase tracking-[0.18em] text-paper/35"
              >
                <span>Learn</span>
                <span className="h-1 w-1 rounded-full bg-red" />
                <span>Build</span>
                <span className="h-1 w-1 rounded-full bg-red" />
                <span>Lead</span>
              </motion.div>
            </motion.div>

            <HeroVisual
              presidentName={president?.name}
              presidentLatinName={president?.latinName}
              presidentRole={president?.role}
            />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-red/20 bg-[#120909] py-16 text-paper sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-red/[0.08] blur-[100px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red/40 to-transparent" />
        </div>
        <div className="shell relative">
          <div className="grid divide-y divide-red/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              { label: hero.philosophy.ideaLabel, text: hero.philosophy.idea, Icon: Lightbulb },
              { label: hero.philosophy.offerLabel, text: hero.philosophy.offer, Icon: Layers },
              { label: hero.philosophy.strengthLabel, text: hero.philosophy.strength, Icon: Fingerprint },
            ].map((item, index) => (
              <motion.article
                key={item.label}
                initial={reduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: reduced ? 0.01 : 0.65,
                  delay: reduced ? 0 : index * 0.08,
                  ease: EASE,
                }}
                className="group relative px-1 py-8 md:px-7 md:py-9 lg:px-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-red/25 bg-red/10 text-red transition duration-300 group-hover:bg-red group-hover:text-paper">
                    <item.Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <span className="text-[10px] tracking-[0.2em] text-red/50">/ {`0${index + 1}`}</span>
                </div>
                <h2 className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-red">
                  {item.label}
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-paper/70">{item.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <SpectrumWave />

      <section id="goals" className="relative scroll-mt-28 overflow-hidden border-t border-red/20 bg-[#140A0A] py-20 text-paper sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-10%] top-1/4 h-80 w-80 rounded-full bg-red/[0.08] blur-[110px]" />
          <div className="absolute right-0 top-0 h-px w-full bg-gradient-to-l from-transparent via-red/30 to-transparent" />
        </div>

        <div className="shell relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-2xl">
              <span className="eyebrow">{goalsSection.eyebrow}</span>
              <h2 className="mt-5 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.045em] text-paper">
                {goalsSection.title}
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-8 text-paper/65">
                {goalsSection.description}
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <button
                type="button"
                onClick={() => navigate('/team')}
                className="btn-secondary group"
              >
                <Users className="h-4 w-4 text-red" strokeWidth={1.7} />
                Meet the Team
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal, index) => (
              <motion.article
                key={goal.id}
                initial={reduced ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: reduced ? 0.01 : 0.7,
                  delay: reduced ? 0 : (index % 3) * 0.08,
                  ease: EASE,
                }}
                whileHover={reduced ? undefined : { y: -6 }}
                className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-2xl border border-red/20 bg-black p-6 text-paper shadow-card transition-colors duration-300 hover:border-red/60 sm:p-7"
              >
                <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
                <div className="absolute -right-16 -top-20 h-48 w-48 rounded-full bg-red/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-red/25 bg-red/10 text-red transition duration-300 group-hover:bg-red group-hover:text-paper">
                    <GoalGlyph icon={goal.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] tracking-[0.18em] text-paper/25">{`0${index + 1}`}</span>
                </div>

                <h3 className="relative mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-red">
                  {goal.label}
                </h3>
                <p className="relative mt-3 text-[15px] leading-8 text-paper/68">{goal.text}</p>

                <div className="relative mt-auto flex items-center gap-1.5 pt-7">
                  <span className="h-0.5 w-10 rounded-full bg-red transition-all duration-500 group-hover:w-14" />
                  <span className="h-0.5 w-4 rounded-full bg-red-dark" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="grain grain-light relative overflow-hidden bg-maroon py-20 text-paper sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(184,40,40,0.28),transparent_58%)]" />
        <SpectrumArcs className="pointer-events-none absolute -right-16 -top-8 h-[360px] w-[540px] rotate-180 text-red/15" />
        <SpectrumArcs className="pointer-events-none absolute -bottom-10 -left-20 h-[360px] w-[540px] text-red/15" />
        <div className="shell relative">
          <Reveal className="flex flex-col items-center text-center">
            <span className="text-[10px] uppercase tracking-[0.32em] text-red" dir="ltr">
              Spectrum · Strength in difference
            </span>
            <blockquote className="mt-7 max-w-4xl font-display text-[clamp(1.8rem,3.8vw,3.2rem)] font-medium leading-[1.35] tracking-[-0.035em] text-paper">
              “{goalsSection.quote.split(/(\bSPECTRUM\b)/i).map((part, index) =>
                part.toUpperCase() === 'SPECTRUM' ? (
                  <mark
                    key={`${part}-${index}`}
                    className="rounded-md bg-red px-2 py-1 text-paper [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
                  >
                    {part}
                  </mark>
                ) : (
                  part
                ),
              )}”
            </blockquote>
            <div className="mt-8 flex items-center gap-1.5">
              <span className="h-1 w-12 rounded-full bg-red" />
              <span className="h-1 w-6 rounded-full bg-red-dark" />
              <span className="h-1 w-3 rounded-full bg-red/45" />
              <span className="h-1 w-1.5 rounded-full bg-red/25" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-black py-20 text-paper sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-red/15 blur-[140px]" />
          <div className="red-grid absolute inset-0 opacity-50" />
        </div>
        <div className="shell relative">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-paper/10 bg-maroon/70 p-7 shadow-warm sm:p-12 lg:p-16">
              <div className="absolute inset-y-0 left-0 w-1 bg-red" />
              <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-red/20" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-red/15" />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                <div className="max-w-2xl">
                  <span className="eyebrow">{cta.eyebrow}</span>
                  <h2 className="mt-5 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.045em] text-paper">
                    {cta.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-[15px] leading-8 text-paper/60">
                    {cta.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={JOIN_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary group"
                    >
                      {cta.button}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                    <button
                      type="button"
                      onClick={() => navigate('/team')}
                      className="btn-ghost group"
                    >
                      Meet the Team
                      <ArrowRight className="h-4 w-4 text-red transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                  <p className="mt-4 text-[11px] text-paper/35">The membership application opens in a new tab.</p>
                </div>
                <div className="relative hidden h-64 w-64 items-center justify-center lg:flex" aria-hidden="true">
                  <div className="absolute inset-0 rounded-full border border-paper/10" />
                  <div className="absolute inset-6 rounded-full border border-dashed border-red/25" />
                  <div className="absolute inset-14 rounded-full bg-red/15 blur-2xl" />
                  <SpectrumMark onDark decorative className="relative h-40 w-auto drop-shadow-[0_24px_50px_rgba(0,0,0,0.55)]" />
                  <span className="absolute bottom-2 right-6 h-2 w-2 rounded-full bg-red shadow-[0_0_22px_rgba(184,40,40,0.9)]" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function HeroVisual({
  presidentName,
  presidentLatinName,
  presidentRole,
}: {
  presidentName?: string
  presidentLatinName?: string
  presidentRole?: string
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const springX = useSpring(pointerX, { stiffness: 120, damping: 18 })
  const springY = useSpring(pointerY, { stiffness: 120, damping: 18 })
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4])
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4])

  const handlePointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: reduced ? 0.01 : 1,
        delay: reduced ? 0 : 0.18,
        ease: EASE,
      }}
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div
        ref={ref}
        onPointerMove={handlePointer}
        onPointerLeave={resetPointer}
        className="relative"
        style={{ perspective: 1400 }}
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="grain grain-light relative aspect-[1/1.04] overflow-hidden rounded-[2rem] border border-paper/10 bg-[radial-gradient(circle_at_50%_38%,#3A1414_0%,#0A0A0A_68%)] shadow-warm"
        >
          <div className="red-grid absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(184,40,40,0.2),transparent_52%)]" />
          <SpectrumArcs className="absolute -bottom-16 left-1/2 w-[130%] -translate-x-1/2 text-red/20" />

          <div className="relative flex h-full flex-col justify-between p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3 text-[8px] uppercase tracking-[0.2em] text-paper/35 sm:text-[9px]" dir="ltr">
              <span>Al-Balqa Applied University</span>
              <span className="text-red">Spectrum — 01</span>
            </div>

            <div className="relative flex flex-1 flex-col items-center justify-center py-5">
              <motion.div
                animate={reduced ? undefined : { rotate: 360 }}
                transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
                className="absolute h-[78%] w-[78%] rounded-full border border-dashed border-red/20"
              />
              <div className="absolute h-[62%] w-[62%] rounded-full border border-paper/[0.07]" />
              <div className="absolute h-[46%] w-[46%] rounded-full bg-red/15 blur-3xl" />
              <SpectrumMark
                onDark
                decorative
                className="relative h-[42%] w-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
              />
              <img
                src={wordmarkLightUrl}
                alt=""
                aria-hidden="true"
                className="relative mt-3 w-[46%] object-contain"
                draggable={false}
              />
              <img
                src={taglineUrl}
                alt=""
                aria-hidden="true"
                className="relative mt-2 w-[40%] object-contain opacity-90"
                draggable={false}
              />
            </div>

            <div>
              <div className="flex items-end justify-between gap-4 border-t border-paper/10 pt-4">
                <div>
                  <p className="text-[8px] uppercase tracking-[0.26em] text-paper/30" dir="ltr">
                    From Binary
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium tracking-[-0.04em] text-paper sm:text-[28px]">
                    To Beyond<span className="text-red">.</span>
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-paper/15 text-paper/55">
                  <ArrowUpLeft className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 text-[8px] text-paper/30 sm:text-[9px]">
                <span className="uppercase tracking-[0.14em]">A multidisciplinary student community</span>
                <span className="tracking-[0.16em]" dir="ltr">0101 / BAU</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          animate={reduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-3 top-14 hidden items-center gap-2 rounded-xl border border-paper/10 bg-black/90 px-3.5 py-2.5 shadow-card backdrop-blur sm:flex"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-red text-[9px] font-semibold text-paper">S</span>
          <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-paper/65">Student Team</span>
        </motion.div>

        <motion.div
          animate={reduced ? undefined : { y: [0, 10, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute -left-3 top-1/2 hidden -translate-y-1/2 rounded-xl border border-paper/10 bg-black/90 px-4 py-3 shadow-card backdrop-blur sm:block"
        >
          <span className="block text-[8px] uppercase tracking-[0.2em] text-paper/30" dir="ltr">Binary → Beyond</span>
          <span className="mt-1 block text-sm tracking-[0.24em] text-red" dir="ltr">1010 0110</span>
        </motion.div>

        {presidentName && (
          <motion.div
            animate={reduced ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -bottom-5 -right-2 hidden items-center gap-3 rounded-xl border border-paper/10 bg-black/95 px-4 py-3 shadow-card backdrop-blur md:flex"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-red to-maroon text-[10px] font-semibold text-paper">
              {getInitials(presidentLatinName ?? presidentName ?? 'Spectrum')}
            </span>
            <span>
              <span className="block text-[10px] font-semibold uppercase text-paper">{presidentName}</span>
              <span className="mt-0.5 block text-[9px] text-paper/40">{presidentRole}</span>
            </span>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
