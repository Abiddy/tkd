import { motion } from 'framer-motion'
import { dojo1Src, dojo2Src, dojo3Src } from '../assets/dojoPhotos'

const PROGRAMS = [
  {
    title: 'Baby Tigers',
    subtitle: 'Ages 4–8 · foundations',
    span: 'md:col-span-7',
    aspect: 'aspect-[21/9] md:aspect-[16/9]',
    img: dojo1Src,
  },
  {
    title: 'Little Tigers',
    subtitle: 'Ages 9–12 · confidence',
    span: 'md:col-span-5',
    aspect: 'aspect-square md:aspect-[4/5]',
    img: dojo2Src,
  },
  {
    title: 'Junior Tigers',
    subtitle: 'Ages 13–17 · focus',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5] md:aspect-square',
    img: dojo3Src,
  },
  {
    title: 'Adults & competition',
    subtitle: 'All levels · power',
    span: 'md:col-span-7',
    aspect: 'aspect-[16/9]',
    img: dojo2Src,
  },
] as const

function ViewWorkButton() {
  return (
    <a
      href="#schedule"
      className="group relative hidden items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm text-text-primary transition-transform hover:scale-[1.02] md:inline-flex"
    >
      <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="absolute inset-0 rounded-full accent-gradient" />
      </span>
      <span className="relative z-10 rounded-full bg-surface px-3 py-1 backdrop-blur-sm transition-colors group-hover:bg-bg">
        View schedule
      </span>
      <span className="relative z-10 transition-transform group-hover:translate-x-0.5" aria-hidden>
        →
      </span>
    </a>
  )
}

export function SelectedWorks() {
  return (
    <section id="programs" className="bg-bg py-12 md:py-16">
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
              <span className="text-xs uppercase tracking-[0.3em] text-muted">Programs</span>
            </div>
            <h2 className="mb-3 text-3xl font-medium tracking-tight text-text-primary md:text-4xl">
              Classes for{' '}
              <span className="font-display italic text-text-primary/90">every age</span>
            </h2>
            <p className="max-w-lg text-sm text-muted md:text-base">
              From first kicks to competition prep—structured guidance, respect on the mat, and
              training that meets you where you are.
            </p>
          </div>
          <ViewWorkButton />
        </motion.header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {PROGRAMS.map((p) => (
            <article
              key={p.title}
              className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface ${p.span}`}
            >
              <div className={`relative w-full overflow-hidden ${p.aspect}`}>
                <img
                  src={p.img}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
                  style={{
                    backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                    backgroundSize: '4px 4px',
                  }}
                  aria-hidden
                />
                <div className="absolute inset-0 flex items-end justify-start bg-bg/0 p-6 opacity-0 backdrop-blur-lg transition-all duration-500 group-hover:bg-bg/70 group-hover:opacity-100">
                  <div className="relative rounded-full p-[2px] accent-gradient">
                    <div className="rounded-full bg-text-primary px-4 py-2 text-xs text-bg md:text-sm">
                      View — <span className="font-display italic">{p.title}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t border-stroke px-5 py-4">
                <h3 className="font-display text-xl italic text-text-primary">{p.title}</h3>
                <p className="text-sm text-muted">{p.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
