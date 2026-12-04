import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  GraduationCap,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { SpectrumMark } from '../components/SpectrumLogo'
import { SpectrumArcs } from '../components/SpectrumArcs'
import { Reveal } from '../components/Reveal'
import { TIER_LABELS } from '../lib/content'
import { getInitials, padNumber } from '../lib/arabic'
import { EASE } from '../lib/motion'
import type { Member } from '../types'
import type { Route } from '../hooks/useHashRoute'

interface TeamProps {
  navigate: (route: Route) => void
  onGoals: () => void
}

const AVATAR_GRADIENTS = [
  'from-red via-red-dark to-maroon',
  'from-maroon via-black to-red-dark',
  'from-red-dark via-maroon to-black',
  'from-black via-maroon to-red',
  'from-red via-maroon to-black',
]

const TEAM_DOTS: Record<string, string> = {
  'Chairman Team': 'bg-red',
  'Logistics Team': 'bg-red',
  'Technical Team': 'bg-red',
  'Research Team': 'bg-red-dark',
  'Relations Team': 'bg-maroon',
  'Media Team': 'bg-red',
  Meetings: 'bg-red-dark',
}

export function Team({ navigate, onGoals }: TeamProps) {
  const { content } = useContent()
  const { members, teamPage } = content
  const reduced = useReducedMotion()

  const chairman = members.find((member) => member.tier === 'chairman')
  const president = members.find((member) => member.tier === 'president')
  const vice = members.filter((member) => member.tier === 'vice')
  const leads = members.filter((member) => member.tier === 'lead')
  const memberNumber = (member: Member) => members.indexOf(member) + 1

  return (
    <>
      <section className="grain grain-light relative overflow-hidden bg-black pb-12 pt-8 text-paper sm:pb-16 sm:pt-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="red-grid absolute inset-0 opacity-60" />
          <div className="absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-red/15 blur-[140px]" />
          <div className="absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-maroon blur-[110px]" />
        </div>

        <div className="shell relative">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[11px] text-paper/40">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="transition hover:text-red"
            >
              Home
            </button>
            <span className="text-paper/20">/</span>
            <span className="text-red">{teamPage.eyebrow}</span>
          </nav>

          <div className="relative overflow-hidden rounded-[2rem] border border-paper/10 bg-maroon/60 px-6 py-12 shadow-warm sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="absolute inset-y-0 left-0 w-1 bg-red" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-red/15" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full border border-paper/[0.06]" />
            <SpectrumArcs className="pointer-events-none absolute -bottom-16 -left-10 h-72 w-[460px] text-red/15 sm:h-80 sm:w-[560px]" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0.01 : 0.8, ease: EASE }}
                className="max-w-2xl"
              >
                <span className="inline-flex items-center gap-2.5 rounded-full border border-red/30 bg-black/25 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-paper/65">
                  <span className="h-1.5 w-1.5 rounded-full bg-red" />
                  {teamPage.eyebrow}
                  <span className="text-paper/20">/</span>
                  <span dir="ltr">Spectrum Team</span>
                </span>
                <h1 className="mt-7 font-display text-[clamp(2.4rem,5vw,4.3rem)] font-semibold leading-[1.06] tracking-[-0.055em] text-paper">
                  {teamPage.title}
                </h1>
                <p className="mt-6 max-w-xl text-[15px] leading-8 text-paper/60">
                  {teamPage.description}
                </p>
              </motion.div>

              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: reduced ? 0.01 : 0.9,
                  delay: reduced ? 0 : 0.18,
                  ease: EASE,
                }}
                className="relative hidden h-60 w-60 shrink-0 items-center justify-center lg:flex xl:h-64 xl:w-64"
                aria-hidden="true"
              >
                <div className="absolute inset-0 rounded-full border border-paper/[0.08]" />
                <div className="absolute inset-5 rounded-full border border-dashed border-red/25" />
                <div className="absolute inset-12 rounded-full bg-red/15 blur-2xl" />
                <SpectrumMark onDark decorative className="relative h-28 w-auto xl:h-32" />
                <span className="absolute -left-2 top-10 h-1.5 w-1.5 rounded-full bg-red shadow-[0_0_18px_rgba(184,40,40,0.9)]" />
                <span className="absolute bottom-6 right-2 h-1 w-1 rounded-full bg-paper/35" />
                <span
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.32em] text-paper/30"
                  dir="ltr"
                >
                  One team · Many spectra
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-red/20 bg-[#120909] py-16 text-paper sm:py-20" aria-labelledby="org-heading">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute right-[-10%] top-1/3 h-96 w-96 rounded-full bg-red/[0.08] blur-[120px]" />
        </div>

        <div className="shell relative">
          <h2 id="org-heading" className="sr-only">
            Spectrum team structure
          </h2>

          {members.length === 0 ? (
            <Reveal>
              <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-red/30 bg-black p-10 text-center">
                <Users className="mx-auto h-8 w-8 text-red" />
                <p className="mt-4 text-lg font-semibold text-paper">No members to show yet</p>
                <p className="mt-2 text-sm text-paper/55">Team information will appear here once it is available.</p>
              </div>
            </Reveal>
          ) : (
            <div className="mx-auto max-w-6xl">
              {chairman && (
                <Reveal>
                  <ChairmanCard member={chairman} number={memberNumber(chairman)} />
                </Reveal>
              )}

              {president && (
                <>
                  {chairman && <Connector />}
                  {chairman && <GroupLabel title="Team President" />}
                  <Reveal>
                    <PresidentCard member={president} number={memberNumber(president)} />
                  </Reveal>
                </>
              )}

              {vice.length > 0 && (
                <>
                  <Connector />
                  <GroupLabel title={vice.length === 1 ? 'Vice President' : 'Vice Presidents'} />
                  <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
                    {vice.map((member) => (
                      <ViceCard key={member.id} member={member} number={memberNumber(member)} />
                    ))}
                  </div>
                </>
              )}

              {leads.length > 0 && (
                <>
                  <Connector />
                  <GroupLabel title="Team Leads" />
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {leads.map((member) => (
                      <MemberCard key={member.id} member={member} number={memberNumber(member)} />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <Reveal className="mt-16">
            <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 overflow-hidden rounded-2xl border border-red/25 bg-black px-6 py-9 text-center text-paper shadow-warm sm:flex-row sm:justify-between sm:text-left">
              <div className="absolute inset-y-0 left-0 w-1 bg-red" />
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red/25 bg-red/10 text-red">
                  <Target className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="text-lg font-semibold tracking-[-0.02em] text-paper">Every member adds a different color</p>
                  <p className="mt-1 text-xs leading-6 text-paper/55">
                    Explore the goals that bring us together and shape our next step.
                  </p>
                </div>
              </div>
              <button type="button" onClick={onGoals} className="btn-primary group shrink-0">
                Explore Our Goals
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function Connector() {
  const reduced = useReducedMotion()
  return (
    <div className="flex justify-center py-1" aria-hidden="true">
      <motion.div
        initial={reduced ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative h-14 w-px origin-top bg-gradient-to-b from-red/20 via-red to-red/20"
      >
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-maroon bg-red" />
      </motion.div>
    </div>
  )
}

function GroupLabel({ title }: { title: string }) {
  return (
    <Reveal className="mb-8 flex items-center justify-center gap-4">
      <span className="h-px w-10 bg-red/30 sm:w-16" />
      <span className="inline-flex items-center rounded-full border border-red/30 bg-black px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-red">
        {title}
      </span>
      <span className="h-px w-10 bg-red/30 sm:w-16" />
    </Reveal>
  )
}

function ChairmanCard({ member, number }: { member: Member; number: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.article
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: reduced ? 0.01 : 0.35, ease: EASE }}
      className="grain grain-light relative overflow-hidden rounded-[2rem] border border-red/35 bg-maroon p-6 text-paper shadow-warm sm:p-9"
    >
      <SpectrumArcs className="pointer-events-none absolute -bottom-16 -left-10 h-64 w-96 text-red/15" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-red to-transparent" />

      <div className="relative grid items-center gap-7 md:grid-cols-[auto_1fr_auto]">
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-red/30 bg-gradient-to-br from-red via-red-dark to-black sm:h-28 sm:w-28">
            <span className="text-2xl font-semibold text-paper sm:text-3xl">
              {getInitials(member.latinName || member.name)}
            </span>
            <SpectrumArcs className="absolute -bottom-1 left-0 w-full text-paper/25" />
          </div>
          <span className="absolute -bottom-2 -left-2 inline-flex h-8 w-8 items-center justify-center rounded-full border-4 border-maroon bg-red text-paper">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
        </div>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-red/30 bg-black/30 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-red">
            Leadership
          </span>
          <h3 className="mt-3 text-2xl font-semibold uppercase tracking-[-0.035em] text-paper sm:text-[32px]">
            {member.name}
          </h3>
          {member.latinName && member.latinName !== member.name && (
            <p
              className="mt-1 text-left text-[10px] uppercase tracking-[0.22em] text-paper/35"
              dir="ltr"
            >
              {member.latinName}
            </p>
          )}
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.12em] text-red">
            {member.role}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-red/20 bg-black/30 px-3 py-1.5 text-[10px] text-paper/70">
              <GraduationCap className="h-3.5 w-3.5 text-red" strokeWidth={1.7} />
              {member.major}
            </span>
          </div>
        </div>

        <div className="hidden flex-col items-end gap-3 md:flex">
          <span className="text-[76px] font-light leading-none text-paper/[0.12]">{padNumber(number)}</span>
          <span
            className="text-[8px] uppercase tracking-[0.28em] text-paper/25"
            dir="ltr"
          >
            Spectrum / Chairman
          </span>
        </div>
      </div>
    </motion.article>
  )
}

function PresidentCard({ member, number }: { member: Member; number: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.article
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: reduced ? 0.01 : 0.35, ease: EASE }}
      className="grain grain-light relative overflow-hidden rounded-[2rem] border border-red/25 bg-black p-6 text-paper shadow-warm sm:p-9"
    >
      <SpectrumArcs className="pointer-events-none absolute -bottom-16 -left-10 h-64 w-96 text-red/15" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-red to-transparent" />

      <div className="relative grid items-center gap-7 md:grid-cols-[auto_1fr_auto]">
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-red/30 bg-gradient-to-br from-red via-red-dark to-black sm:h-28 sm:w-28">
            <span className="text-2xl font-semibold text-paper sm:text-3xl">
              {getInitials(member.latinName || member.name)}
            </span>
            <SpectrumArcs className="absolute -bottom-1 left-0 w-full text-paper/25" />
          </div>
          <span className="absolute -bottom-2 -left-2 inline-flex h-8 w-8 items-center justify-center rounded-full border-4 border-black bg-red text-paper">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
        </div>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-red/30 bg-maroon/40 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-red">
            Team President
            <span className="h-1 w-1 rounded-full bg-red/60" />
            Leadership
          </span>
          <h3 className="mt-3 text-2xl font-semibold uppercase tracking-[-0.035em] text-paper sm:text-[32px]">
            {member.name}
          </h3>
          {member.latinName && member.latinName !== member.name && (
            <p
              className="mt-1 text-left text-[10px] uppercase tracking-[0.22em] text-paper/35"
              dir="ltr"
            >
              {member.latinName}
            </p>
          )}
          <p className="mt-3 text-sm leading-7 text-paper/70">{member.role}</p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-red/20 bg-maroon/30 px-3 py-1.5 text-[10px] text-paper/65">
              <GraduationCap className="h-3.5 w-3.5 text-red" strokeWidth={1.7} />
              {member.major}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-red/20 bg-maroon/30 px-3 py-1.5 text-[10px] text-paper/65">
              <span className="h-1.5 w-1.5 rounded-full bg-red" />
              {member.team}
            </span>
          </div>
        </div>

        <div className="hidden flex-col items-end gap-3 md:flex">
          <span className="text-[76px] font-light leading-none text-paper/[0.12]">{padNumber(number)}</span>
          <span
            className="text-[8px] uppercase tracking-[0.28em] text-paper/25"
            dir="ltr"
          >
            Spectrum / Leadership
          </span>
        </div>
      </div>
    </motion.article>
  )
}

function ViceCard({ member, number }: { member: Member; number: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.article
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: reduced ? 0.01 : 0.35, ease: EASE }}
      className="group relative h-full overflow-hidden rounded-2xl border border-paper/10 bg-black p-6 text-paper shadow-card sm:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
      <SpectrumArcs className="pointer-events-none absolute -bottom-12 -left-8 h-48 w-72 text-red/10" />
      <span className="absolute left-6 top-5 text-[11px] tracking-[0.16em] text-paper/30">{padNumber(number)}</span>
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-red/25 bg-gradient-to-br from-red-dark to-black">
          <span className="text-xl font-semibold text-paper">
            {getInitials(member.latinName || member.name)}
          </span>
          <SpectrumArcs className="absolute -bottom-1 left-0 w-full text-paper/25" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="inline-flex rounded-full border border-red/25 bg-red/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-red">
            {TIER_LABELS[member.tier]}
          </span>
          <h3 className="mt-2 text-xl font-semibold uppercase tracking-[-0.03em] text-paper sm:text-2xl">
            {member.name}
          </h3>
          {member.latinName && member.latinName !== member.name && (
            <p
              className="mt-0.5 text-left text-[9px] uppercase tracking-[0.18em] text-paper/30"
              dir="ltr"
            >
              {member.latinName}
            </p>
          )}
          <p className="mt-2 text-[13px] leading-7 text-paper/60">{member.role}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px] text-paper/45">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-red" strokeWidth={1.7} />
              {member.major}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full ${TEAM_DOTS[member.team] ?? 'bg-red'}`} />
              {member.team}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function MemberCard({ member, number }: { member: Member; number: number }) {
  const accent = AVATAR_GRADIENTS[number % AVATAR_GRADIENTS.length]
  const reduced = useReducedMotion()

  return (
    <motion.article
      whileHover={reduced ? undefined : { y: -6 }}
      transition={{ duration: reduced ? 0.01 : 0.35, ease: EASE }}
      className="group relative h-full overflow-hidden rounded-2xl border border-red/20 bg-black p-6 text-paper shadow-card transition-colors duration-500 hover:border-red"
    >
      <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-red/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-start justify-between">
        <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-red/25 bg-gradient-to-br">
          <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
          <span className="relative text-lg font-semibold text-paper">
            {getInitials(member.latinName || member.name)}
          </span>
          <SpectrumArcs className="absolute -bottom-1 left-0 w-full text-paper/30" />
        </div>
        <span className="text-[11px] tracking-[0.16em] text-paper/30">{padNumber(number)}</span>
      </div>

      <div className="relative mt-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-red/25 bg-maroon/40 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-red">
          <span className={`h-1 w-1 rounded-full ${TEAM_DOTS[member.team] ?? 'bg-red'}`} />
          {member.team}
        </span>
        <h3 className="mt-3 text-xl font-semibold uppercase tracking-[-0.03em] text-paper">{member.name}</h3>
        {member.latinName && member.latinName !== member.name && (
          <p
            className="mt-1 text-left text-[9px] uppercase tracking-[0.18em] text-paper/35"
            dir="ltr"
          >
            {member.latinName}
          </p>
        )}
        <p className="mt-3 min-h-[3.5rem] text-[13px] leading-7 text-paper/60">{member.role}</p>
      </div>

      <div className="relative mt-5 flex items-center gap-2 border-t border-red/20 pt-4 text-[10px] text-paper/50">
        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-red" strokeWidth={1.7} />
        <span>{member.major}</span>
      </div>

      <span className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-red to-transparent transition-transform duration-500 group-hover:scale-x-100" />
    </motion.article>
  )
}
