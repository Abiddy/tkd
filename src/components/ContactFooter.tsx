import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { HlsVideo } from './HlsVideo'

const PHRASE = 'SILVA TAEKWONDO • INGLEWOOD • DISCIPLINE • RESPECT • '
const MARQUEE = Array(10).fill(PHRASE).join('')

const SOCIAL = [
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'Yelp', href: 'https://www.yelp.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
] as const

export function ContactFooter() {
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 40,
      ease: 'none',
      repeat: -1,
    })
    return () => {
      tween.kill()
    }
  }, [])

  return (
    <footer id="contact" className="relative overflow-hidden bg-bg pt-16 md:pt-20">
      <div className="absolute inset-0">
        <HlsVideo flipVertical />
        <div className="absolute inset-0 bg-black/60" aria-hidden />
      </div>

      <div className="relative z-10">
        <div className="overflow-hidden border-y border-white/10 py-6 md:py-8">
          <div ref={trackRef} className="flex w-max will-change-transform">
            <span className="whitespace-nowrap px-4 font-display text-4xl italic text-text-primary/90 md:text-6xl lg:text-7xl">
              {MARQUEE}
            </span>
            <span className="whitespace-nowrap px-4 font-display text-4xl italic text-text-primary/90 md:text-6xl lg:text-7xl">
              {MARQUEE}
            </span>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 py-16 text-center md:px-10 lg:px-16">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">Get in touch</p>
          <h2 className="max-w-2xl font-display text-4xl italic leading-tight text-text-primary md:text-5xl">
            Visit the dojang in Inglewood
          </h2>
          <p className="max-w-lg text-sm text-muted md:text-base">
            979 N La Brea Ave, Floor 2, Inglewood, CA 90302 — serving students across Los Angeles
            County with structured classes and a welcoming community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+13107042082"
              className="rounded-full bg-text-primary px-8 py-3.5 text-sm text-bg transition-all hover:scale-105 hover:shadow-[0_0_0_2px_#89aacc,0_0_14px_rgba(137,170,204,0.35)]"
            >
              Call (310) 704-2082
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=979+N+La+Brea+Ave+Inglewood+CA+90302"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border-2 border-stroke bg-bg/80 px-8 py-3.5 text-sm text-text-primary backdrop-blur-md transition-all hover:scale-105 hover:border-transparent hover:shadow-[0_0_0_2px_#89aacc,0_0_14px_rgba(137,170,204,0.35)]"
            >
              Open in Maps
            </a>
          </div>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex rounded-full p-[2px] transition-transform hover:scale-[1.02]"
          >
            <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="absolute inset-0 rounded-full accent-gradient" />
            </span>
            <span className="relative rounded-full bg-surface/90 px-8 py-3 text-sm text-text-primary backdrop-blur-md">
              Instagram ↗
            </span>
          </a>
        </div>

        <div className="border-t border-white/10 bg-bg/80 px-6 py-6 backdrop-blur-md md:px-10">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 text-sm text-muted md:flex-row">
            <div className="flex flex-wrap justify-center gap-6 md:justify-start">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-text-primary"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Enrolling new students
            </div>
          </div>
          <p className="mx-auto mt-6 max-w-[1200px] text-center text-xs text-muted">
            Silva Taekwondo · Fan site built as a demo layout · Official:{' '}
            <a
              href="https://silvatkd.com/"
              className="text-text-primary underline-offset-2 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              silvatkd.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
