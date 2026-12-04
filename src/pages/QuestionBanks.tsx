import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Eye, FileText } from 'lucide-react'
import { SpectrumArcs } from '../components/SpectrumArcs'
import { Reveal } from '../components/Reveal'
import { padNumber } from '../lib/arabic'
import { EASE } from '../lib/motion'
import type { Route } from '../hooks/useHashRoute'

interface QuestionBanksProps {
  navigate: (route: Route) => void
}

interface QuestionBankItem {
  id: string
  title: string
  category: string
  file: string
  summary: string
}

const PDF_BANKS: QuestionBankItem[] = [
  {
    id: 'bank-cpp',
    title: 'C++',
    category: 'Programming',
    file: 'cpp.pdf',
    summary: 'Midterm (66 questions) and Final (90 questions) practice question bank.',
  },
  {
    id: 'bank-electric-circuits-1',
    title: 'Electric Circuits 1',
    category: 'Electrical Engineering',
    file: 'electric-circuits-1.pdf',
    summary: '220 multiple-choice questions covering Electric Circuits 1.',
  },
]

const CATEGORIES = ['All', ...Array.from(new Set(PDF_BANKS.map((bank) => bank.category)))]

export function QuestionBanks({ navigate }: QuestionBanksProps) {
  const reduced = useReducedMotion()
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredBanks =
    selectedCategory === 'All'
      ? PDF_BANKS
      : PDF_BANKS.filter((bank) => bank.category === selectedCategory)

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
            <span className="text-red">Question Banks</span>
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
                  Question Banks
                  <span className="text-paper/20">/</span>
                  <span dir="ltr">Spectrum Library</span>
                </span>
                <h1 className="mt-7 font-display text-[clamp(2.4rem,5vw,4.3rem)] font-semibold uppercase leading-[1.04] tracking-[-0.055em] text-paper">
                  Question Banks<span className="text-red">.</span>
                </h1>
                <p className="mt-6 max-w-xl text-[15px] leading-8 text-paper/60">
                  A curated library of question banks from the Spectrum team. Each
                  document sits in its own card — open it to preview directly in your
                  browser.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-red/30 bg-red/10 px-4 py-2 text-[11px] text-paper/70">
                    <FileText className="h-3.5 w-3.5 text-red" strokeWidth={1.7} />
                    {PDF_BANKS.length} PDF documents
                  </span>
                  <span
                    className="text-[9px] uppercase tracking-[0.24em] text-paper/30"
                    dir="ltr"
                  >
                    PDF · A4 · Ready to read
                  </span>
                </div>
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
                <FileText className="relative h-20 w-20 text-paper/75" strokeWidth={1.1} />
                <span className="absolute -left-2 top-10 h-1.5 w-1.5 rounded-full bg-red shadow-[0_0_18px_rgba(184,40,40,0.9)]" />
                <span className="absolute bottom-6 right-2 h-1 w-1 rounded-full bg-paper/35" />
                <span
                  className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.32em] text-paper/30"
                  dir="ltr"
                >
                  Study · Practice · Master
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-red/20 bg-[#120909] pb-4 pt-14 text-paper sm:pt-16">
        <div className="shell">
          <Reveal>
            <p className="mx-auto max-w-4xl text-center text-[clamp(1.35rem,2.7vw,2.1rem)] font-medium leading-[1.45] tracking-[-0.025em] text-paper">
              These question banks contain material for both{' '}
              <mark className="rounded-sm bg-maroon px-2 py-0.5 text-paper underline decoration-red decoration-[3px] underline-offset-[6px] [box-decoration-break:clone]">
                Midterm and Final exams.
              </mark>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#120909] pb-20 pt-8 text-paper sm:pb-24 sm:pt-10" aria-labelledby="banks-heading">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute right-[-10%] top-1/3 h-96 w-96 rounded-full bg-red/[0.08] blur-[120px]" />
        </div>

        <div className="shell relative">
          <h2 id="banks-heading" className="sr-only">
            Question bank PDFs
          </h2>

          <div className="mb-8 flex flex-wrap items-center justify-center gap-2.5" role="tablist" aria-label="Question bank categories">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition duration-300 ${
                    active
                      ? 'border-red bg-red text-paper shadow-[0_12px_30px_-16px_rgba(184,40,40,0.9)]'
                      : 'border-red/25 bg-black text-paper/65 hover:border-red hover:bg-maroon/60 hover:text-paper'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredBanks.map((bank, index) => (
              <Reveal key={bank.id} delay={(index % 3) * 0.06}>
                <motion.article
                  whileHover={reduced ? undefined : { y: -6 }}
                  transition={{ duration: reduced ? 0.01 : 0.35, ease: EASE }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-red/20 bg-black p-6 text-paper shadow-card transition-colors duration-300 hover:border-red/60 sm:p-7"
                >
                  <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="absolute -right-12 -top-16 h-44 w-44 rounded-full bg-red/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex items-start justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-red/25 bg-red/10 text-red transition-colors duration-300 group-hover:bg-red group-hover:text-paper">
                      <FileText className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span className="text-[11px] tracking-[0.18em] text-paper/30">{padNumber(index + 1)}</span>
                  </div>

                  <div className="relative mt-6 flex-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-red/25 bg-maroon/40 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-red">
                      <span className="h-1 w-1 rounded-full bg-red" />
                      {bank.category}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-paper sm:text-[22px]">
                      {bank.title}
                    </h3>
                    <p
                      className="mt-1 text-left text-[11px] tracking-[0.08em] text-paper/35"
                      dir="ltr"
                    >
                      {bank.file}
                    </p>
                    <p className="mt-3 text-[13px] leading-7 text-paper/60">
                      {bank.summary}
                    </p>
                  </div>

                  <div className="relative mt-6 flex flex-wrap items-center gap-2.5 border-t border-red/20 pt-5">
                    <a
                      href={`./${bank.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !min-h-10 !px-5 !py-2 !text-[12px]"
                      aria-label={`View ${bank.title} (${bank.file})`}
                    >
                      <Eye className="h-4 w-4" strokeWidth={1.7} />
                      View PDF
                    </a>
                    <a
                      href={`./${bank.file}`}
                      download={bank.file}
                      className="btn-ghost !min-h-10 !border-red/30 !bg-[#1A0B0B] !px-4 !py-2 !text-[12px] hover:!bg-maroon"
                      aria-label={`Download ${bank.title} (${bank.file})`}
                    >
                      <Download className="h-4 w-4 text-red" strokeWidth={1.7} />
                      Download
                    </a>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-red/25 bg-maroon px-6 py-6 text-center text-paper shadow-warm sm:flex-row sm:justify-between sm:text-left">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red/30 bg-red/10 text-red">
                  <FileText className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <p className="font-semibold tracking-[-0.02em] text-paper">More resources are on the way</p>
                  <p className="mt-1 text-xs leading-6 text-paper/55">
                    New banks will be added here as the team prepares them.
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => navigate('/')} className="btn-ghost group shrink-0">
                Back to Home
                <ArrowRight className="h-4 w-4 text-red transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
