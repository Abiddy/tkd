import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const WORDS = ['Discipline', 'Strength', 'Community']

type LoadingScreenProps = {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0)
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / 2700)
      setCount(Math.floor(t * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setCount(100)
        window.setTimeout(() => onComplete(), 400)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % WORDS.length)
    }, 900)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col bg-bg">
      <motion.div
        className="absolute left-6 top-6 md:left-10 md:top-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-muted">Silva TKD</span>
      </motion.div>

        <div className="flex flex-1 items-center justify-center px-6">
        <div className="relative flex min-h-[5rem] w-full max-w-4xl items-center justify-center md:min-h-[7rem] lg:min-h-[8rem]">
          <AnimatePresence mode="wait">
            <motion.span
              key={WORDS[wordIndex]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="absolute inset-x-0 font-display text-4xl italic text-text-primary/80 md:text-6xl lg:text-7xl"
            >
              {WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-6 font-display text-6xl tabular-nums text-text-primary md:bottom-12 md:right-10 md:text-8xl lg:text-9xl">
        {String(count).padStart(3, '0')}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-stroke/50">
        <div
          className="accent-gradient h-full origin-left shadow-[0_0_8px_rgba(137,170,204,0.35)] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${count / 100})` }}
        />
      </div>
    </div>
  )
}
