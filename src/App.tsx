import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'
import { Home } from './pages/Home'
import { Team } from './pages/Team'
import { QuestionBanks } from './pages/QuestionBanks'
import { useHashRoute } from './hooks/useHashRoute'
import { EASE } from './lib/motion'

export default function App() {
  const { route, navigate } = useHashRoute()
  const reduced = useReducedMotion()

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Spectrum | From Binary to Beyond',
      '/team': 'Team Members | Spectrum',
      '/questions': 'Question Banks | Spectrum',
    }
    document.title = titles[route]
  }, [route])

  const onGoals = () => {
    if (route === '/') {
      document.getElementById('goals')?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      })
      return
    }
    window.sessionStorage.setItem('spectrum:scroll-target', 'goals')
    navigate('/')
  }

  const skipToContent = () => {
    const main = document.getElementById('main-content')
    main?.focus()
    main?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <button
        type="button"
        onClick={skipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-red focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={route}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduced ? 0.01 : 0.4, ease: EASE }}
          className="flex min-h-screen flex-col"
        >
          <Header route={route} navigate={navigate} onGoals={onGoals} />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {route === '/team' ? (
              <Team navigate={navigate} onGoals={onGoals} />
            ) : route === '/questions' ? (
              <QuestionBanks navigate={navigate} />
            ) : (
              <Home navigate={navigate} onGoals={onGoals} />
            )}
          </main>
          <Footer navigate={navigate} onGoals={onGoals} />
        </motion.div>
      </AnimatePresence>

      <BackToTop />
    </div>
  )
}
