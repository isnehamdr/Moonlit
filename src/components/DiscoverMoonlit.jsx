// import { useState } from 'react'

// const NavLink = ({ href, children, ...props }) => (
//   <a href={href} {...props}>{children}</a>
// )

// const IMAGE = '/images/hero2.jpg'

// function Background() {
//   const [failed, setFailed] = useState(false)
//   if (!failed) {
//     return (
//       <img src={IMAGE} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)}
//         className="absolute inset-0 h-full w-full object-cover object-center" />
//     )
//   }
//   return (
//     <div aria-hidden="true" className="absolute inset-0 overflow-hidden"
//       style={{ background: 'linear-gradient(135deg, #152A4D 0%, #0B1B33 100%)' }}>
//       <svg viewBox="0 0 400 400" className="absolute -right-16 top-1/2 h-[150%] w-auto -translate-y-1/2 opacity-25">
//         <circle cx="200" cy="200" r="190" fill="none" stroke="#C6A560" strokeWidth="1.2" />
//         <circle cx="200" cy="200" r="130" fill="none" stroke="#C6A560" strokeWidth="1" />
//         <circle cx="200" cy="200" r="70" fill="#C6A560" fillOpacity=".5" />
//         <circle cx="228" cy="184" r="66" fill="#152A4D" />
//       </svg>
//     </div>
//   )
// }

// export default function DiscoverMoonlit() {
//   return (
//     <section aria-labelledby="discover-title"
//       className="relative flex min-h-[440px] items-center justify-center bg-[#0B1B33] px-6 py-10 sm:min-h-[520px] sm:px-6 sm:py-14 lg:min-h-[600px] lg:py-14">
//       <Background />

//       <div className="relative w-full max-w-[680px] bg-[#F6F4EF] px-6 py-8 text-center shadow-[0_12px_40px_rgba(11,27,51,.35)] sm:px-10 sm:py-10 lg:px-10 lg:py-8">
//         <h2 id="discover-title" className="text-[26px] font-bold leading-tight text-[#0B1B33] sm:text-[32px] lg:text-[34px]">
//           Discover Moonlit Hotels &amp; Resorts
//         </h2>
//         <p className="mt-4 text-[17px] font-semibold leading-snug text-[#0B1B33] sm:text-[18px]">
//           5 brands. 4 loyalty tiers. 50+ years of combined leadership.
//         </p>
//         <div aria-hidden="true" className="mx-auto my-5 h-px w-16 bg-[#5F6B7A]/40" />
//         <p className="text-[15px] leading-relaxed text-[#5F6B7A] sm:text-base lg:text-[16px]">
//           Moonlit Hotels &amp; Resorts is a Kathmandu-based hotel management, franchise and consulting company.
//           Its team guides hotels and resorts from first sketch to sustained performance, and franchises its five
//           Nepali hotel brands to owners. Global standards, local soul.
//         </p>
//         <NavLink href="/about"
//           className="mt-7 block border-2 border-[#A8842F] px-6 py-3.5 text-center text-[14px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF] sm:inline-block sm:px-10">
//           Learn about MHR
//         </NavLink>
//       </div>
//     </section>
//   )
// }


import { useState, useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

const IMAGE = '/images/hero2.jpg'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Background({ imgRef }) {
  const [failed, setFailed] = useState(false)
  if (!failed) {
    return (
      <img
        ref={imgRef}
        src={IMAGE}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />
    )
  }
  return (
    <div
      ref={imgRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden will-change-transform"
      style={{ background: 'linear-gradient(135deg, #152A4D 0%, #0B1B33 100%)' }}
    >
      <svg
        viewBox="0 0 400 400"
        className="absolute -right-16 top-1/2 h-[150%] w-auto -translate-y-1/2 opacity-25"
      >
        <circle cx="200" cy="200" r="190" fill="none" stroke="#C6A560" strokeWidth="1.2" />
        <circle cx="200" cy="200" r="130" fill="none" stroke="#C6A560" strokeWidth="1" />
        <circle cx="200" cy="200" r="70" fill="#C6A560" fillOpacity=".5" />
        <circle cx="228" cy="184" r="66" fill="#152A4D" />
      </svg>
    </div>
  )
}

export default function DiscoverMoonlit() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const cardRef = useRef(null)
  const titleRef = useRef(null)
  const statsRef = useRef(null)
  const dividerRef = useRef(null)
  const bodyRef = useRef(null)
  const ctaRef = useRef(null)

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // ---- Reduced motion: everything visible, no motion ----
      if (prefersReducedMotion()) {
        gsap.set(
          [cardRef.current, titleRef.current, statsRef.current, dividerRef.current, bodyRef.current, ctaRef.current].filter(Boolean),
          { opacity: 1, y: 0, scale: 1 }
        )
        return
      }

      // ---- Background: parallax + subtle ambient zoom ----
      if (bgRef.current) {
        // Entrance: slow zoom out from a slightly larger scale
        gsap.fromTo(
          bgRef.current,
          { scale: 1.12 },
          {
            scale: 1.04,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        )

        // Continuous parallax as the section scrolls through the viewport
        gsap.to(bgRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      }

      // ---- Card: fade + gentle rise ----
      const trigger = { trigger: sectionRef.current, start: 'top 75%', once: true }

      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, y: 40, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out', scrollTrigger: trigger }
        )
      }

      // ---- Inside the card: staggered content reveal ----
      const contentTl = gsap.timeline({
        scrollTrigger: trigger,
        delay: 0.2,
      })
      if (titleRef.current) {
        contentTl.fromTo(
          titleRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          0
        )
      }
      if (statsRef.current) {
        contentTl.fromTo(
          statsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
          '-=0.35'
        )
      }
      if (dividerRef.current) {
        contentTl.fromTo(
          dividerRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.5, ease: 'power2.out', transformOrigin: 'center' },
          '-=0.3'
        )
      }
      if (bodyRef.current) {
        contentTl.fromTo(
          bodyRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
          '-=0.25'
        )
      }
      if (ctaRef.current) {
        contentTl.fromTo(
          ctaRef.current,
          { opacity: 0, y: 16, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' },
          '-=0.2'
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="discover-title"
      className="relative flex min-h-[440px] items-center justify-center overflow-hidden bg-[#0B1B33] px-6 py-10 sm:min-h-[520px] sm:px-6 sm:py-14 lg:min-h-[600px] lg:py-14"
    >
      <Background imgRef={bgRef} />

      {/* subtle dark overlay to lift the card off the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0B1B33]/40 via-[#0B1B33]/30 to-[#0B1B33]/55"
      />

      <div
        ref={cardRef}
        className="relative w-full max-w-[680px] bg-[#F6F4EF] px-6 py-8 text-center shadow-[0_12px_40px_rgba(11,27,51,.35)] sm:px-10 sm:py-10 lg:px-10 lg:py-8"
      >
        <h2
          ref={titleRef}
          id="discover-title"
          className="text-[26px] font-bold leading-tight text-[#0B1B33] sm:text-[32px] lg:text-[34px]"
        >
          Discover Moonlit Hotels &amp; Resorts
        </h2>
        <p
          ref={statsRef}
          className="mt-4 text-[17px] font-semibold leading-snug text-[#0B1B33] sm:text-[18px]"
        >
          5 brands. 4 loyalty tiers. 50+ years of combined leadership.
        </p>
        <div
          ref={dividerRef}
          aria-hidden="true"
          className="mx-auto my-5 h-px w-16 bg-[#5F6B7A]/40"
        />
        <p
          ref={bodyRef}
          className="text-[15px] leading-relaxed text-[#5F6B7A] sm:text-base lg:text-[16px]"
        >
          Moonlit Hotels &amp; Resorts is a Kathmandu-based hotel management, franchise and consulting company.
          Its team guides hotels and resorts from first sketch to sustained performance, and franchises its five
          Nepali hotel brands to owners. Global standards, local soul.
        </p>
        <div ref={ctaRef} className="mt-7">
          <NavLink
            href="/about"
            className="block border-2 border-[#A8842F] px-6 py-3.5 text-center text-[14px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF] sm:inline-block sm:px-10"
          >
            Learn about MHR
          </NavLink>
        </div>
      </div>
    </section>
  )
}