import { useReducedMotion } from 'framer-motion'

type Review = {
  id: string
  name: string
  meta: string
  quote: string
}

const REVIEWS: Review[] = [
  {
    id: 'powell',
    name: 'Anthony Powell',
    meta: '2 reviews · 5 months ago',
    quote:
      "I've been training at Silva Taekwondo since May 2025. I came in April after time away from Taekwondo and wanted a place to get back into it—this gym has been the right fit.",
  },
  {
    id: 'gurung',
    name: 'Rowena Gurung',
    meta: '2 reviews · 1 year ago',
    quote:
      'My daughter has trained here for more than 5 years. Mr. Silva and his wife are incredibly skilled and passionate, with personalized attention. The training area is always clean and welcoming.',
  },
  {
    id: 'bryan',
    name: 'Almeda Bryan',
    meta: 'Local Guide · 23 reviews · 5 years ago',
    quote:
      "Silva's Taekwondo is amazing—outstanding and spectacular. The Silva family are patient, encouraging, strict, and true cheerleaders for every student. I highly recommend Silva for your child.",
  },
  {
    id: 'lawson',
    name: 'Terilyn Lawson',
    meta: '6 reviews · 6 years ago',
    quote:
      'Having trained elsewhere, I knew what a quality gym looks like: proper technique, Olympic-style training, conditioning, clean facilities, knowledgeable teachers, and professionalism. Silva delivers.',
  },
  {
    id: 'burgess',
    name: 'J. Burgess',
    meta: '4 reviews · 2 years ago',
    quote:
      'Silva Martial Arts is fantastic—kindness and compassion alongside real Taekwondo. My shy 4-year-old, now 6, is full of confidence and progressing faster than I imagined. Thank you.',
  },
  {
    id: 'nilo',
    name: 'Nilo',
    meta: '1 review · 6 years ago',
    quote:
      'Five stars easily! I have fun every time. The hospitality is great, the people are great, and Mr. Silva is really helpful with the students.',
  },
  {
    id: 'jorrin',
    name: 'Gedy Jorrin',
    meta: '3 reviews · 5 years ago',
    quote:
      'I love how Silva genuinely shows kids how to be better and keep striving. So glad my son has the opportunity to learn and grow from Silva and his team.',
  },
  {
    id: 'norwood',
    name: 'Annette Norwood',
    meta: '12 reviews · 4 years ago',
    quote:
      "Being at Silva Taekwondo is more than learning Taekwondo—it's learning a healthy lifestyle.",
  },
  {
    id: 'bob',
    name: 'Bob',
    meta: 'Local Guide · 26 reviews · 8 years ago',
    quote:
      'My daughter Aminah goes there—great place and a great teacher in Mr. Silva. I recommend it to everyone. Come ready to work, not play games!',
  },
  {
    id: 'martinez',
    name: 'Claudia Martinez',
    meta: '1 review · 6 years ago',
    quote:
      'Very nice place. This class has helped my daughter be more disciplined and focused at school—and it is a very fun class.',
  },
  {
    id: 'flores',
    name: 'Steven & Debby Flores',
    meta: '1 review · 6 years ago',
    quote:
      'Very nice place and the teachers are very friendly and knowledgeable. My son loves it.',
  },
  {
    id: 'perkins',
    name: 'Lauren Perkins',
    meta: '1 review · 3 years ago',
    quote:
      'Silva Taekwondo is the best. I feel supported on my journey toward black belt—this is the place to train.',
  },
  {
    id: 'cisneros',
    name: 'Rosario Cisneros',
    meta: 'Local Guide · 26 reviews · 7 years ago',
    quote: 'Very good teachers for my children—they have helped them a lot here.',
  },
  {
    id: 'harris',
    name: 'Derone Harris',
    meta: 'Local Guide · 37 reviews · 6 years ago',
    quote: 'Very nice place—the people are very nice.',
  },
  {
    id: 'rey',
    name: 'Tati Rey',
    meta: 'Local Guide · 53 reviews · 3 years ago',
    quote:
      'Excellent teacher. I bring my 14-year-old son—it helps him a lot physically and emotionally. The classes are very good value for the price.',
  },
  {
    id: 'cortez',
    name: 'Jorge Cortez',
    meta: '3 reviews · 9 years ago',
    quote: 'My son goes to class here. He is a very good teacher and has a lot of patience.',
  },
]

function initials(name: string) {
  const parts = name.replace(/&/g, ' ').split(/\s+/).filter(Boolean)
  const a = parts[0]?.[0] ?? '?'
  const b = parts[1]?.[0] ?? ''
  return (a + b).toUpperCase()
}

function StarRow() {
  return (
    <div className="mb-4 flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 shrink-0 text-[#c4e87a]"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.9l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.5z" />
        </svg>
      ))}
    </div>
  )
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="shrink-0 rounded-2xl border border-stroke bg-surface p-5 shadow-sm">
      <StarRow />
      <blockquote className="mb-6 text-sm leading-relaxed text-text-primary/95 md:text-[15px]">
        “{review.quote}”
      </blockquote>
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stroke bg-bg text-xs font-semibold uppercase tracking-wide text-muted"
          aria-hidden
        >
          {initials(review.name)}
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold text-text-primary">{review.name}</p>
          <p className="truncate text-xs text-muted">{review.meta}</p>
        </div>
      </div>
    </article>
  )
}

function MarqueeColumn({
  reviews,
  direction,
  durationSec,
}: {
  reviews: Review[]
  direction: 'up' | 'down'
  durationSec: number
}) {
  const reduceMotion = useReducedMotion()
  const doubled = [...reviews, ...reviews]

  if (reduceMotion) {
    return (
      <div className="flex flex-col gap-4">
        {reviews.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
    )
  }

  return (
    <div
      className="review-marquee-col group relative h-[min(72vh,680px)] overflow-hidden md:h-[min(78vh,720px)]"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
      }}
    >
      <div
        className={`flex flex-col gap-4 will-change-transform ${
          direction === 'up' ? 'reviews-marquee-up' : 'reviews-marquee-down'
        }`}
        style={{ animationDuration: `${durationSec}s` }}
      >
        {doubled.map((r, i) => (
          <ReviewCard key={`${r.id}-${i}`} review={r} />
        ))}
      </div>
    </div>
  )
}

export function ReviewsSection() {
  const mid = Math.ceil(REVIEWS.length / 2)
  const colUp = REVIEWS.slice(0, mid)
  const colDown = REVIEWS.slice(mid)

  return (
    <section
      id="reviews"
      className="border-b border-stroke bg-bg py-14 md:py-20"
      aria-label="Student and parent reviews"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <div className="mb-10 max-w-2xl md:mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" aria-hidden />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">Reviews</span>
          </div>
          <h2 className="mb-3 text-3xl font-medium tracking-tight text-text-primary md:text-4xl">
            What families say about{' '}
            <span className="font-display italic text-text-primary/90">Silva</span>
          </h2>
          <p className="text-sm text-muted md:text-base">
            Real Google reviews from students and parents—owner replies are not shown here.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
          <MarqueeColumn reviews={colUp} direction="up" durationSec={72} />
          <MarqueeColumn reviews={colDown} direction="down" durationSec={80} />
        </div>
      </div>
    </section>
  )
}
