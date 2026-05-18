import { motion } from 'framer-motion'
import { dojo1Src, dojo2Src, dojo3Src } from '../assets/dojoPhotos'

const ROWS = [
  {
    title: 'Why structure matters on the mat',
    read: '4 min',
    date: 'Apr 2026',
    img: dojo1Src,
  },
  {
    title: 'Sparring night: safety first, growth always',
    read: '6 min',
    date: 'Mar 2026',
    img: dojo2Src,
  },
  {
    title: 'Parents’ guide: first month of Taekwondo',
    read: '5 min',
    date: 'Feb 2026',
    img: dojo3Src,
  },
  {
    title: 'From white belt to confidence at school',
    read: '3 min',
    date: 'Jan 2026',
    img: dojo1Src,
  },
] as const

export function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.header
          className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-stroke" aria-hidden />
              <span className="text-xs uppercase tracking-[0.3em] text-muted">From the mat</span>
            </div>
            <h2 className="mb-3 text-3xl font-medium tracking-tight text-text-primary md:text-4xl">
              Recent <span className="font-display italic text-text-primary/90">thoughts</span>
            </h2>
            <p className="max-w-lg text-sm text-muted md:text-base">
              Notes for families and students—training mindset, etiquette, and everyday discipline.
            </p>
          </div>
          <a
            href="#contact"
            className="group relative hidden items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm text-text-primary transition-transform hover:scale-[1.02] md:inline-flex"
          >
            <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="absolute inset-0 rounded-full accent-gradient" />
            </span>
            <span className="relative z-10 rounded-full bg-surface px-3 py-1 backdrop-blur-sm transition-colors group-hover:bg-bg">
              Visit the dojang
            </span>
            <span className="relative z-10" aria-hidden>
              →
            </span>
          </a>
        </motion.header>

        <ul className="flex flex-col gap-4">
          {ROWS.map((row) => (
            <li key={row.title}>
              <a
                href="#contact"
                className="flex items-center gap-4 rounded-[40px] border border-stroke bg-surface/30 p-4 transition-colors hover:bg-surface sm:gap-6 sm:rounded-full sm:p-4"
              >
                <img
                  src={row.img}
                  alt=""
                  className="h-16 w-20 shrink-0 rounded-2xl object-cover sm:h-20 sm:w-24"
                  loading="lazy"
                />
                <div className="min-w-0 flex-1 text-left">
                  <p className="truncate font-medium text-text-primary sm:text-lg">{row.title}</p>
                  <p className="text-xs text-muted sm:text-sm">
                    {row.read} · {row.date}
                  </p>
                </div>
                <span className="hidden text-muted sm:inline" aria-hidden>
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
