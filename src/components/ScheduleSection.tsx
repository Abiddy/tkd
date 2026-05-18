import { motion } from 'framer-motion'

const BLOCKS = [
  { label: 'Baby Tigers', detail: 'Mon · Tue · Thu · 4:00–4:55pm', ages: 'Ages 4–8' },
  { label: 'Little Tigers', detail: 'Mon · Tue · Thu · 5:00–5:55pm', ages: 'Ages 9–12' },
  { label: 'Junior Tigers', detail: 'Mon · Tue · Thu · 5:00–6:55pm', ages: 'Ages 13–17' },
  {
    label: 'Intermediate / sparring',
    detail: 'Wed · Fri · 5:30–7:00pm',
    ages: 'Little Tigers + Juniors',
  },
  {
    label: 'Advanced & black belts',
    detail: 'Mon · Tue · Thu · 7:00–8:30pm',
    ages: 'Competition track',
  },
  {
    label: 'Advanced & black belts',
    detail: 'Wed · Fri · 7:00–8:30pm',
    ages: 'Competition track',
  },
  { label: 'Adults — all levels', detail: 'Mon · Wed · Fri · 8:30–9:30pm', ages: '18+' },
] as const

export function ScheduleSection() {
  return (
    <section id="schedule" className="border-y border-stroke bg-surface/20 py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" aria-hidden />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">Schedule & tuition</span>
          </div>
          <h2 className="mb-3 font-display text-3xl italic text-text-primary md:text-4xl">
            Train on your night
          </h2>
          <p className="mb-10 max-w-2xl text-sm text-muted md:text-base">
            Beginners welcome across every group. Monthly tuition is kept as accessible as we can
            for Southern California—about <strong className="text-text-primary">$179</strong>{' '}
            per month (roughly $14.90 per class). Long-term students may qualify for better rates—
            call us to talk through options.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BLOCKS.map((b) => (
              <div
                key={`${b.label}-${b.detail}`}
                className="rounded-2xl border border-stroke bg-bg/60 p-5 backdrop-blur-sm"
              >
                <p className="text-xs uppercase tracking-wider text-muted">{b.ages}</p>
                <p className="mt-1 font-display text-xl italic text-text-primary">{b.label}</p>
                <p className="mt-2 text-sm text-muted">{b.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
