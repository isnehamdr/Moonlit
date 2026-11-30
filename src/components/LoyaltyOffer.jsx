

// import { useState } from 'react'


// const NavLink = ({ href, children, ...props }) => (
//   <a href={href} {...props}>{children}</a>
// )

// const IMAGE = '/images/loyaltyprogram.jpeg' // picture of the Moonlit Circle logo (leave '' to draw the emblem in code)

// const steps = [
//   { title: 'Join free', text: 'Online, at any Moonlit hotel or at check-in.' },
//   { title: 'Stay and earn', text: 'One account across Grand, Sanctuary, Select, Inn and Hearth.' },
//   { title: 'Rise through the moon phases', text: 'From Crescent to Supermoon.' },
// ]

// /* The Moonlit Circle emblem: a navy disc with a gold rim and the moon phases around a star */
// function Emblem() {
//   const gold = '#C6A560'
//   return (
//     <div className="flex h-full w-full items-center justify-center p-4 sm:p-6"
//       style={{ background: 'radial-gradient(70% 80% at 50% 40%, #152A4D 0%, #0B1B33 100%)' }}>
//       <svg viewBox="0 0 400 300" role="img" aria-label="Moonlit Circle emblem: moon phases around a star" className="h-full w-full">
//         {/* disc and rings */}
//         <circle cx="200" cy="150" r="132" fill="#0B1B33" stroke={gold} strokeWidth="4" />
//         <circle cx="200" cy="150" r="116" fill="none" stroke={gold} strokeOpacity=".3" strokeWidth="1.2" />
//         <circle cx="200" cy="150" r="84" fill="none" stroke={gold} strokeOpacity=".3" strokeWidth="1.2" />

//         {/* crescent, top */}
//         <circle cx="200" cy="66" r="17" fill={gold} />
//         <circle cx="207" cy="62" r="15" fill="#0B1B33" />

//         {/* full moon with rings, left */}
//         <circle cx="116" cy="150" r="30" fill="none" stroke={gold} strokeOpacity=".35" strokeWidth="1.2" />
//         <circle cx="116" cy="150" r="19" fill={gold} />

//         {/* half moon, right */}
//         <circle cx="284" cy="150" r="17" fill="none" stroke={gold} strokeOpacity=".5" strokeWidth="1.2" />
//         <path d="M284 133a17 17 0 0 1 0 34z" fill={gold} />

//         {/* full moon, bottom */}
//         <circle cx="200" cy="234" r="19" fill={gold} />

//         {/* four-point star, centre */}
//         <path d="M200 118C204 136 208 145 228 150 208 155 204 164 200 182 196 164 192 155 172 150 192 145 196 136 200 118Z" fill={gold} />
//       </svg>
//     </div>
//   )
// }

// export default function LoyaltyOffer() {
//   const [failed, setFailed] = useState(false)
//   const showImage = IMAGE && !failed

//   return (
//     <section aria-labelledby="loyalty-title" className="bg-[#152A4D] py-12 sm:py-16 lg:py-20">
//       <div className="mx-auto grid max-w-7xl items-center gap-8 px-8 sm:px-6 md:grid-cols-2 lg:gap-14 lg:px-6">
//         {/* visual */}
//         <div className={`w-full overflow-hidden ring-2 ring-[#C6A560] ${showImage ? '' : 'aspect-[4/3]'}`}>
//           {showImage
//             ? <img src={IMAGE} alt="Moonlit Circle loyalty program" width="1600" height="800" loading="lazy" decoding="async" onError={() => setFailed(true)} className="block h-auto w-full" />
//             : <Emblem />}
//         </div>

//         {/* text */}
//         <div>
//           <p className="text-[18px] font-semibold leading-snug text-[#C6A560] sm:text-[20px]">Welcome to the Circle:</p>
//           <h2 id="loyalty-title" className="mt-1 text-[26px] font-bold leading-tight text-[#F6F4EF] sm:text-[30px] lg:text-[34px]">
//             One loyalty program for every Moonlit hotel
//           </h2>
//           <p className="mt-4 text-[15px] leading-relaxed text-[#F6F4EF]/80 sm:text-base">
//             Moonlit Circle is the loyalty program of Moonlit Hotels &amp; Resorts. Your light is on wherever you stay.
//             Your data stays private, and we ask for marketing consent separately.{' '}
//             <NavLink href="/loyalty-program#how-it-works"
//               className="text-[#C6A560] underline underline-offset-2 hover:text-[#F6F4EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]">
//               See how it works
//             </NavLink>
//           </p>

//           {/* how it works, from the factsheet */}
//           <ol className="mt-6 space-y-4">
//             {steps.map((s, i) => (
//               <li key={s.title} className="flex items-start gap-4">
//                 <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#C6A560] text-[14px] font-bold text-[#C6A560]">
//                   {i + 1}
//                 </span>
//                 <p className="text-[15px] leading-snug text-[#F6F4EF]/80 sm:text-base">
//                   <span className="font-semibold text-[#F6F4EF]">{s.title}.</span> {s.text}
//                 </p>
//               </li>
//             ))}
//           </ol>

//           <NavLink href="/contact-us"
//             className="mt-8 block bg-[#C6A560] px-6 py-3.5 text-center text-[14px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#152A4D] sm:inline-block sm:px-10 sm:text-left">
//             Join Moonlit Circle
//           </NavLink>
//         </div>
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

const IMAGE = '/images/loyaltyprogram.jpeg' // picture of the Moonlit Circle logo (leave '' to draw the emblem in code)

const steps = [
  { title: 'Join free', text: 'Online, at any Moonlit hotel or at check-in.' },
  { title: 'Stay and earn', text: 'One account across Grand, Sanctuary, Select, Inn and Hearth.' },
  { title: 'Rise through the moon phases', text: 'From Crescent to Supermoon.' },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* The Moonlit Circle emblem: a navy disc with a gold rim and the moon phases around a star */
function Emblem({ floatRef }) {
  const gold = '#C6A560'
  return (
    <div
      className="flex h-full w-full items-center justify-center p-4 sm:p-6"
      style={{ background: 'radial-gradient(70% 80% at 50% 40%, #152A4D 0%, #0B1B33 100%)' }}
    >
      <div ref={floatRef} className="h-full w-full will-change-transform">
        <svg
          viewBox="0 0 400 300"
          role="img"
          aria-label="Moonlit Circle emblem: moon phases around a star"
          className="h-full w-full"
        >
          {/* disc and rings */}
          <circle cx="200" cy="150" r="132" fill="#0B1B33" stroke={gold} strokeWidth="4" />
          <circle cx="200" cy="150" r="116" fill="none" stroke={gold} strokeOpacity=".3" strokeWidth="1.2" />
          <circle cx="200" cy="150" r="84" fill="none" stroke={gold} strokeOpacity=".3" strokeWidth="1.2" />

          {/* crescent, top */}
          <circle cx="200" cy="66" r="17" fill={gold} />
          <circle cx="207" cy="62" r="15" fill="#0B1B33" />

          {/* full moon with rings, left */}
          <circle cx="116" cy="150" r="30" fill="none" stroke={gold} strokeOpacity=".35" strokeWidth="1.2" />
          <circle cx="116" cy="150" r="19" fill={gold} />

          {/* half moon, right */}
          <circle cx="284" cy="150" r="17" fill="none" stroke={gold} strokeOpacity=".5" strokeWidth="1.2" />
          <path d="M284 133a17 17 0 0 1 0 34z" fill={gold} />

          {/* full moon, bottom */}
          <circle cx="200" cy="234" r="19" fill={gold} />

          {/* four-point star, centre */}
          <path
            d="M200 118C204 136 208 145 228 150 208 155 204 164 200 182 196 164 192 155 172 150 192 145 196 136 200 118Z"
            fill={gold}
          />
        </svg>
      </div>
    </div>
  )
}

export default function LoyaltyOffer() {
  const [failed, setFailed] = useState(false)
  const showImage = IMAGE && !failed

  // Refs
  const sectionRef = useRef(null)
  const visualRef = useRef(null)
  const emblemFloatRef = useRef(null)
  const eyebrowRef = useRef(null)
  const titleRef = useRef(null)
  const bodyRef = useRef(null)
  const stepRefs = useRef([])
  const ctaRef = useRef(null)

  // ---- ScrollTrigger entrance animations (run once) ----
  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        const targets = [
          visualRef.current,
          eyebrowRef.current,
          titleRef.current,
          bodyRef.current,
          ...stepRefs.current,
          ctaRef.current,
        ].filter(Boolean)
        gsap.set(targets, { opacity: 1, x: 0, y: 0, scale: 1 })
        return
      }

      const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

      // Visual column — slide in from the left with a soft scale
      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          { opacity: 0, x: -40, scale: 0.96 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: trigger,
          }
        )
      }

      // Text column — timeline for staggered reveal
      const textTl = gsap.timeline({ scrollTrigger: trigger })
      if (eyebrowRef.current) {
        textTl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
          0.1
        )
      }
      if (titleRef.current) {
        textTl.fromTo(
          titleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        )
      }
      if (bodyRef.current) {
        textTl.fromTo(
          bodyRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
          '-=0.35'
        )
      }

      const stepEls = stepRefs.current.filter(Boolean)
      if (stepEls.length) {
        textTl.fromTo(
          stepEls,
          { opacity: 0, x: 24 },
          { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out', stagger: 0.12 },
          '-=0.25'
        )
      }

      if (ctaRef.current) {
        textTl.fromTo(
          ctaRef.current,
          { opacity: 0, y: 18, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' },
          '-=0.2'
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // ---- Floating loop ONLY on the emblem (not the image) ----
  useLayoutEffect(() => {
    if (showImage) return // image should stay still
    if (!emblemFloatRef.current || prefersReducedMotion()) return

    let tween
    const startFloat = () => {
      tween = gsap.to(emblemFloatRef.current, {
        y: 8,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    }
    const timer = setTimeout(startFloat, 1000)

    return () => {
      clearTimeout(timer)
      tween && tween.kill()
    }
  }, [showImage])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="loyalty-title"
      className="bg-[#152A4D] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-8 sm:px-6 md:grid-cols-2 lg:gap-14 lg:px-6">
        {/* visual */}
        <div
          ref={visualRef}
          className={`w-full overflow-hidden ring-2 ring-[#C6A560] will-change-transform ${
            showImage ? '' : 'aspect-[4/3]'
          }`}
        >
          {showImage ? (
            <img
              src={IMAGE}
              alt="Moonlit Circle loyalty program"
              width="1600"
              height="800"
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="block h-auto w-full"
            />
          ) : (
            <Emblem floatRef={emblemFloatRef} />
          )}
        </div>

        {/* text */}
        <div>
          <p
            ref={eyebrowRef}
            className="text-[18px] font-semibold leading-snug text-[#C6A560] sm:text-[20px]"
          >
            Welcome to the Circle:
          </p>
          <h2
            ref={titleRef}
            id="loyalty-title"
            className="mt-1 text-[26px] font-bold leading-tight text-[#F6F4EF] sm:text-[30px] lg:text-[34px]"
          >
            One loyalty program for every Moonlit hotel
          </h2>
          <p
            ref={bodyRef}
            className="mt-4 text-[15px] leading-relaxed text-[#F6F4EF]/80 sm:text-base"
          >
            Moonlit Circle is the loyalty program of Moonlit Hotels &amp; Resorts. Your light is on
            wherever you stay. Your data stays private, and we ask for marketing consent
            separately.{' '}
            <NavLink
              href="/loyalty-program#how-it-works"
              className="text-[#C6A560] underline underline-offset-2 hover:text-[#F6F4EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]"
            >
              See how it works
            </NavLink>
          </p>

          <ol className="mt-6 space-y-4">
            {steps.map((s, i) => (
              <li
                key={s.title}
                ref={(el) => (stepRefs.current[i] = el)}
                className="flex items-start gap-4"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#C6A560] text-[14px] font-bold text-[#C6A560]"
                >
                  {i + 1}
                </span>
                <p className="text-[15px] leading-snug text-[#F6F4EF]/80 sm:text-base">
                  <span className="font-semibold text-[#F6F4EF]">{s.title}.</span> {s.text}
                </p>
              </li>
            ))}
          </ol>

          <div ref={ctaRef} className="mt-8">
            <NavLink
              href="/contact-us"
              className="block bg-[#C6A560] px-6 py-3.5 text-center text-[14px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#152A4D] sm:inline-block sm:px-10 sm:text-left"
            >
              Join Moonlit Circle
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  )
}