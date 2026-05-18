import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'framer-motion'
import { dojoGallery } from '../assets/dojoPhotos'

gsap.registerPlugin(ScrollTrigger)

const IMAGES = dojoGallery

export function Explorations() {
  const wrapRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const col1Ref = useRef<HTMLDivElement>(null)
  const col2Ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number | null>(null)

  useLayoutEffect(() => {
    const wrap = wrapRef.current
    const pin = pinRef.current
    const c1 = col1Ref.current
    const c2 = col2Ref.current
    if (!wrap || !pin || !c1 || !c2) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrap,
        start: 'top top',
        end: 'bottom bottom',
        pin,
        pinSpacing: false,
      })

      gsap.fromTo(
        c1,
        { yPercent: 8 },
        {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        },
      )

      gsap.fromTo(
        c2,
        { yPercent: -6 },
        {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        },
      )
    }, wrap)

    return () => ctx.revert()
  }, [])

  const col1 = IMAGES.slice(0, 3)
  const col2 = IMAGES.slice(3, 6)

  return (
    <section ref={wrapRef} className="relative min-h-[300vh] bg-bg">
      <div
        ref={pinRef}
        className="relative z-10 flex h-screen flex-col items-center justify-center px-6 text-center"
      >
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">Gallery</p>
        <h2 className="mb-4 max-w-3xl font-display text-4xl italic leading-tight text-text-primary md:text-6xl">
          Visual <span className="text-text-primary/80">playground</span>
        </h2>
        <p className="mb-8 max-w-md text-sm text-muted md:text-base">
          Moments from classes, belt tests, and community events—movement, color, and energy from
          the floor at Silva Taekwondo.
        </p>
        <a
          href="https://silvatkd.com/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/80 px-5 py-2 text-sm text-text-primary backdrop-blur-md transition-colors hover:border-muted"
        >
          See the original site
          <span aria-hidden>↗</span>
        </a>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 md:px-8">
        <div className="grid max-w-[1400px] grid-cols-2 gap-8 md:gap-24 lg:gap-40">
          <div ref={col1Ref} className="pointer-events-auto flex flex-col items-end gap-10 pt-24">
            {col1.map((src, i) => (
              <button
                key={`gallery-c1-${i}`}
                type="button"
                className="aspect-square w-full max-w-[280px] rotate-[-4deg] overflow-hidden rounded-3xl border border-stroke bg-surface shadow-lg transition-transform hover:rotate-0 hover:scale-[1.02] md:max-w-[320px]"
                onClick={() => setOpen(i)}
              >
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
          <div ref={col2Ref} className="pointer-events-auto flex flex-col items-start gap-10 pb-24">
            {col2.map((src, i) => (
              <button
                key={`gallery-c2-${i}`}
                type="button"
                className="aspect-square w-full max-w-[280px] rotate-[3deg] overflow-hidden rounded-3xl border border-stroke bg-surface shadow-lg transition-transform hover:rotate-0 hover:scale-[1.02] md:max-w-[320px]"
                onClick={() => setOpen(i + 3)}
              >
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.button
            type="button"
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            aria-label="Close gallery"
          >
            <motion.img
              key={open}
              src={IMAGES[open]}
              alt=""
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  )
}
