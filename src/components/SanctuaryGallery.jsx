import { useState } from 'react'

const photos = [
  // layout = classes for the md+ grid (6 columns). Mobile layout is handled separately.
  { caption: 'Resort masterplan, day view', src: '/images/s1.jpeg',
    className: 'col-span-2 aspect-[4/3] md:col-span-4 md:row-span-2 md:aspect-auto' },
  { caption: 'Resort at night', src: '/images/s1.jpeg',
    className: 'md:col-span-2' },
  { caption: 'Pool and guest wings', src: '/images/s2.jpeg',
    className: 'md:col-span-2' },
  { caption: 'Reception', src: '/images/s3.jpeg',
    className: 'md:col-span-2' },
  { caption: 'Deluxe king room', src: '/images/s4.jpeg',
    className: 'md:col-span-2' },
  { caption: 'Twin room', src: '/images/s5.jpeg',
    className: 'md:col-span-2' },
  { caption: 'Suite living room', src: '/images/s6.jpeg',
    className: 'md:col-span-2' },
  { caption: 'Banquet hall', src: '/images/s7.jpeg',
    className: 'md:col-span-2' },
  { caption: 'Coffee shop', src: '/images/s8.jpeg',
    className: 'col-span-2 md:col-span-2' },
]

function Tile({ src, caption, className = '' }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure
      className={`group relative min-h-0 overflow-hidden rounded-md bg-[#152A4D] ${
        className.includes('aspect-') ? '' : 'aspect-[4/3] md:aspect-auto'
      } ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={caption}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#152A4D] via-[#2F5D50] to-[#0B1B33]"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent"
      />
      <figcaption className="absolute bottom-0 left-0 right-0 p-3 font-sans text-[10px] font-semibold uppercase tracking-wider text-white sm:p-4 sm:text-[11px]">
        {caption}
      </figcaption>
    </figure>
  )
}

export default function SanctuaryGallery() {
  return (
    <section aria-labelledby="sanctuary-heading" className="bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8842F]">
          <span aria-hidden="true">+ </span>Moonlit Sanctuary
        </p>

        <h2
          id="sanctuary-heading"
          className="mt-2 font-serif text-3xl font-bold leading-tight text-[#0B1B33] sm:text-4xl lg:text-5xl"
        >
          A first look at Moonlit Sanctuary.
        </h2>

        <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-[#5F6B7A] sm:text-md">
          Architectural renders of the upcoming resort, which belongs to the Moonlit Sanctuary
          brand. Images show design intent and may change before opening.
        </p>

        {/* Mobile: 2 columns. md and up: 6-column mosaic with fixed row heights. */}
        <div className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 md:auto-rows-[150px] md:grid-cols-6 lg:auto-rows-[190px] xl:auto-rows-[230px]">
          {photos.map((p) => (
            <Tile key={p.caption} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}