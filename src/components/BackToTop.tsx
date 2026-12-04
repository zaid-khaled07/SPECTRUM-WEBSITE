import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { EASE } from '../lib/motion'

const SCROLL_THRESHOLD = 280

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: reduced ? 0.01 : 0.28, ease: EASE }}
          className="group fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-red/45 bg-black/95 text-paper shadow-[0_14px_34px_-12px_rgba(184,40,40,0.65)] backdrop-blur transition-colors duration-300 hover:-translate-y-1 hover:border-red hover:bg-red hover:text-paper hover:shadow-[0_18px_40px_-10px_rgba(184,40,40,0.9)] sm:bottom-7 sm:right-7"
        >
          <ArrowUp
            className="h-5 w-5 text-red transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-paper"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
