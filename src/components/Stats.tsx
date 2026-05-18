import { motion } from 'framer-motion'

const STATS = [
  { value: '10+', label: 'Years of instruction on the mat' },
  { value: 'All', label: 'Ages—from Baby Tigers to adults' },
  { value: '100%', label: 'Commitment to student growth' },
] as const

export function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 md:grid-cols-3 md:gap-6 md:px-10 lg:px-16">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            className="rounded-3xl border border-stroke bg-surface/40 p-8 text-center md:text-left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="font-display text-5xl italic text-text-primary md:text-6xl">{s.value}</p>
            <p className="mt-2 text-sm text-muted md:text-base">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
