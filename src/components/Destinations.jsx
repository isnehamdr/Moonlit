import { useState } from 'react'

/*
  Put your photos in /public/images/ (or change the src values).
  A missing image falls back to a gradient so the layout never breaks.
  Optional fonts: Cormorant Garamond (serif) and Montserrat (sans) in your Tailwind config.
*/

const destinations = [
  {
    name: 'Pokhara',
    tag: 'Lakes and Himalayan views',
    src: '/images/pokhara.jpg',
    href: '/find-a-hotel?destination=Pokhara',
    from: '#3B5B8C',
    to: '#0B1B33',
  },
  {
    name: 'Chitwan',
    tag: 'Jungle, river and wildlife',
    src: '/images/chitwan.jpg',
    href: '/find-a-hotel?destination=Chitwan',
    from: '#2F5D50',
    to: '#0B1B33',
  },
  {
    name: 'Kathmandu',
    tag: 'Our home base',
    src: '/images/ktm.jpg',
    href: '/find-a-hotel?destination=Kathmandu',
    from: '#152A4D',
    to: '#0B1B33',
  },
]

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33]'

function Star({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 0c.8 6.2 5.8 11.2 12 12-6.2.8-11.2 5.8-12 12-.8-6.2-5.8-11.2-12-12C6.2 11.2 11.2 6.2 12 0z" fill="currentColor" />
    </svg>
  )
}

function Card({ d }) {
  const [failed, setFailed] = useState(false)
  const hasImage = d.src && !failed

  return (
    <a
      // href={d.href}
      className={`group relative block aspect-[4/3] overflow-hidden rounded-md border border-white/10 sm:aspect-[4/4.4] ${focus}`}
    >
      {hasImage ? (
        <img
          src={d.src}
          alt={`${d.name}, ${d.tag.toLowerCase()}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: `linear-gradient(180deg, ${d.from} 0%, ${d.to} 100%)` }}
        />
      )}

      {/* star on the photo-less card */}
      {!hasImage && (
        <Star className="absolute right-5 top-5 h-8 w-8 text-[#C6A560] sm:right-6 sm:top-6 sm:h-9 sm:w-9" />
      )}

      {/* bottom shade so text stays readable on photos */}
      {hasImage && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0B1B33]/85 via-[#0B1B33]/40 to-transparent"
        />
      )}

      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 lg:p-6">
        <h3 className="font-serif text-2xl font-bold leading-none text-[#F6F4EF] sm:text-[26px] lg:text-3xl">
          {d.name}
        </h3>
        <p className="mt-2 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#F6F4EF]/75 sm:text-[11px]">
          {d.tag}
        </p>
      </div>
    </a>
  )
}

export default function Destinations() {
  return (
    <section aria-labelledby="destinations-heading" className="bg-[#0B1B33] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6A560] sm:text-[11px]">
          <span aria-hidden="true">+ </span>Destinations
        </p>

        <h2
          id="destinations-heading"
          className="mt-2 font-serif text-3xl font-bold leading-tight text-[#F6E7C1] sm:text-4xl lg:text-5xl"
        >
          Nepal, where we work.
        </h2>

        <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-[#8FA6C9] sm:text-[15px]">
          From the Himalayan lakeside to the Terai jungle, every Moonlit hotel is designed around the
          place it stands in. Choose a destination to start a search.
        </p>

        {/* 1 column on phones, 2 on small tablets (third card spans), 3 from md up */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:gap-5">
          {destinations.map((d, i) => (
            <div key={d.name} className={i === 2 ? 'sm:col-span-2 md:col-span-1' : ''}>
              <Card d={d} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}