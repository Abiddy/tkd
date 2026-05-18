import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Navbar } from './Navbar'

const ROLES = ['Black Belt', 'Family', 'Champion', 'Student']

type HeroProps = {
  ready: boolean
}

export function Hero({ ready }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const [roleIndex, setRoleIndex] = useState(0)

  useLayoutEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.name-reveal', { opacity: 0, y: 50, duration: 1.2, delay: 0.1 }).from(
        '.blur-in',
        {
          opacity: 0,
          filter: 'blur(10px)',
          y: 20,
          duration: 1,
          stagger: 0.1,
        },
        '-=0.5',
      )
    }, rootRef)
    return () => ctx.revert()
  }, [ready])

  useLayoutEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length)
    }, 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <div className="absolute inset-0">
        <video
          className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
          src="/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/20" aria-hidden />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent"
          aria-hidden
        />
      </div>

      <Navbar />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-24 pt-28 text-center md:px-10">
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-muted">
          Inglewood, CA
        </p>
        <h1 className="name-reveal mb-6 font-display text-6xl italic leading-[0.9] tracking-tight text-text-primary md:text-8xl lg:text-9xl">
          Silva Taekwondo
        </h1>
        <p className="blur-in mb-12 text-sm text-muted md:text-base">
          A{' '}
          <span
            key={roleIndex}
            className="animate-role-fade-in inline-block font-display italic text-text-primary"
          >
            {ROLES[roleIndex]}
          </span>{' '}
          lives in Los Angeles County.
        </p>
        <p className="blur-in mb-12 max-w-md text-sm text-muted md:text-base">
          Professional Taekwondo for children, teens, and adults—whether you are stepping on the
          mat for the first time or refining competition technique.
        </p>
        <div className="blur-in inline-flex flex-wrap justify-center gap-4">
          <a
            href="#programs"
            className="rounded-full bg-text-primary px-7 py-3.5 text-sm text-bg shadow-none transition-all duration-300 hover:scale-105 hover:bg-bg hover:text-text-primary hover:shadow-[0_0_0_2px_#89aacc,0_0_14px_rgba(137,170,204,0.35)]"
          >
            View programs
          </a>
          <a
            href="#contact"
            className="rounded-full border-2 border-stroke bg-bg px-7 py-3.5 text-sm text-text-primary transition-all duration-300 hover:scale-105 hover:border-transparent hover:shadow-[0_0_0_2px_#89aacc,0_0_14px_rgba(137,170,204,0.35)]"
          >
            Reach out
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-[0.2em] text-muted">Scroll</span>
        <div className="relative h-10 w-px overflow-hidden bg-stroke">
          <div className="absolute left-0 top-0 h-1/2 w-full animate-scroll-down accent-gradient opacity-80" />
        </div>
      </div>
    </section>
  )
}
