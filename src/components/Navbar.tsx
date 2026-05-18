import { useEffect, useState } from 'react'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Programs', href: '#programs' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Contact', href: '#contact' },
] as const

function SayHiButton() {
  return (
    <a
      href="tel:+13107042082"
      className="group/call relative mr-1 inline-flex shrink-0 rounded-full p-[2px] transition-transform hover:scale-[1.02] active:scale-[0.98]"
    >
      <span
        className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 gradient-border-animated group-hover/call:opacity-100"
        aria-hidden
      />
      <span className="relative inline-flex items-center gap-1 rounded-full border border-white/10 bg-surface/90 px-3 py-1.5 text-xs text-text-primary backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm">
        Call
        <span aria-hidden>↗</span>
      </span>
    </a>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('Home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <nav
        className={`group inline-flex items-center rounded-full border border-white/10 bg-surface/90 px-2 py-2 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-md shadow-black/10' : ''
        }`}
        aria-label="Primary"
      >
        <a
          href="#home"
          className="relative ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full p-[2px] transition-transform duration-300 hover:scale-110"
          aria-label="Silva Taekwondo home"
        >
          <span
            className="absolute inset-0 rounded-full accent-gradient transition-opacity duration-300 group-hover:opacity-90"
            style={{ background: 'linear-gradient(-90deg, #89AACC 0%, #4E85BF 100%)' }}
          />
          <span className="relative flex h-[calc(100%-4px)] w-[calc(100%-4px)] items-center justify-center rounded-full bg-bg font-display text-[13px] italic text-text-primary transition-colors">
            ST
          </span>
        </a>

        <div className="mx-1 hidden h-5 w-px bg-stroke sm:block" aria-hidden />

        <div className="flex max-w-[min(100vw-2rem,1400px)] flex-wrap items-center justify-center gap-0.5 sm:gap-1">
          {LINKS.map(({ label, href }) => {
            const isActive = active === label
            return (
              <a
                key={label}
                href={href}
                onClick={() => setActive(label)}
                className={`rounded-full px-2 py-1.5 text-[11px] transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                  isActive
                    ? 'bg-stroke/50 text-text-primary'
                    : 'text-muted hover:bg-stroke/50 hover:text-text-primary'
                }`}
              >
                {label}
              </a>
            )
          })}
        </div>

        <div className="mx-1 hidden h-5 w-px bg-stroke sm:block" aria-hidden />

        <SayHiButton />
      </nav>
    </header>
  )
}
