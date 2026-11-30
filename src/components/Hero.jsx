import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import gsap from 'gsap'
import BookingBar from './BookingBar'

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

// Only ONE slide with your provided content
const slides = [
  {
    label: 'Moonlit Hotels & Resorts',
    title: 'Global Standards, Local Soul.',
    text: 'Moonlit Hotels & Resorts is a Nepali hotel management, franchise, asset management and consulting company. We guide hotels and resorts from first sketch to sustained performance. We also franchise Moonlit hotels and resorts.',
    cta: 'About Moonlit',
    href: '/about',
    image: '/images/hero.jpeg',
    alt: 'Moonlit Hotels & Resorts',
  },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function SlideImage({ src, alt, eager }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div
        aria-hidden="true"
        className="h-full w-full"
        style={{ background: 'linear-gradient(135deg, #152A4D 0%, #0B1B33 100%)' }}
      />
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-center will-change-transform"
    />
  )
}

/* --------------------- The animated card --------------------- */
function HeroCard({ slide }) {
  const cardRef = useRef(null)
  const labelRef = useRef(null)
  const titleRef = useRef(null)
  const textRef = useRef(null)
  const ctaRef = useRef(null)

  // Entrance animation on mount
  useLayoutEffect(() => {
    if (!cardRef.current) return
    if (prefersReducedMotion()) return

    const targets = [labelRef.current, titleRef.current, textRef.current, ctaRef.current]
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(cardRef.current, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0)
    tl.fromTo(
      targets,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
      0.15
    )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div
      ref={cardRef}
      aria-live="polite"
      className="w-full max-w-[560px] border-t-4 border-[#C6A560] bg-[#F6F4EF] p-5 shadow-[0_10px_36px_rgba(11,27,51,.3)] sm:p-6 lg:px-8 lg:py-7"
    >
      <p
        ref={labelRef}
        className="text-[15px] font-bold leading-snug text-[#A8842F] sm:text-[17px] lg:text-[19px]"
      >
        {slide.label}
      </p>
      <h2
        ref={titleRef}
        className="mt-1 text-[24px] font-extrabold italic leading-[1.15] tracking-[-0.02em] text-[#0B1B33] sm:text-[28px] lg:text-[38px]"
      >
        {slide.title}
      </h2>
      <p
        ref={textRef}
        className="mt-3 text-[14px] leading-relaxed text-[#5F6B7A] sm:text-[15px] lg:text-[16px]"
      >
        {slide.text}
      </p>
      <div ref={ctaRef} className="mt-5">
        <NavLink
          href={slide.href}
          className="inline-block w-full rounded-sm bg-[#C6A560] px-6 py-3 text-center text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF] sm:w-auto"
        >
          {slide.cta}
        </NavLink>
      </div>
    </div>
  )
}

/* --------------------- Slide image layer with Ken Burns --------------------- */
function SlideLayer({ slide }) {
  const wrapRef = useRef(null)
  const imgRef = useRef(null)

  useLayoutEffect(() => {
    if (!wrapRef.current) return
    if (prefersReducedMotion()) return

    const tl = gsap.timeline()
    if (imgRef.current) {
      tl.fromTo(
        imgRef.current,
        { scale: 1.02, xPercent: 0, yPercent: 0 },
        { scale: 1.12, xPercent: -1, yPercent: -1, duration: 9, ease: 'none', repeat: -1, yoyo: true, repeatDelay: 0.5 },
        0
      )
    }
    return () => tl.kill()
  }, [])

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <div ref={imgRef} className="h-full w-full">
        <SlideImage src={slide.image} alt={slide.alt} eager={true} />
      </div>
    </div>
  )
}

/* --------------------- Main Hero (single card, no carousel logic) --------------------- */
export default function Hero() {
  const s = slides[0]

  return (
    <section
      aria-label="Featured"
      className="relative bg-[#F6F4EF] select-none"
    >
      {/* image area: taller on tablets so the longer card text always fits */}
      <div className="relative h-[260px] w-full overflow-hidden bg-[#0B1B33] sm:h-[340px] md:h-[520px] lg:h-[580px]">
        <SlideLayer slide={s} />

        {/* card on the image: tablets and larger */}
        <div className="pointer-events-none absolute inset-0 hidden items-center md:flex">
          <div className="pointer-events-auto mx-auto flex w-full px-14 lg:px-24">
            <HeroCard slide={s} />
          </div>
        </div>
      </div>

      {/* card under the image: phones */}
      <div className="relative -mt-10 px-4 pb-8 md:hidden">
        <HeroCard slide={s} />
      </div>
        <BookingBar/>
    </section>
  )
}