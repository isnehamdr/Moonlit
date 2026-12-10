// import { useEffect, useRef, useState, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const NavLink = ({ href, children, ...props }) => (
//   <a href={href} {...props}>{children}</a>
// )

// const icon = 'h-[4.5rem] w-[4.5rem]'
// const icons = {
//   crescent: (
//     <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
//       <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" />
//     </svg>
//   ),
//   half: (
//     <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
//       <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
//       <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
//     </svg>
//   ),
//   full: (
//     <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
//       <circle cx="12" cy="12" r="9" fill="currentColor" />
//     </svg>
//   ),
//   super: (
//     <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
//       <circle cx="12" cy="12" r="6.5" fill="currentColor" />
//       <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
//       <circle cx="12" cy="12" r="8.3" fill="none" stroke="currentColor" strokeWidth=".6" strokeOpacity=".6" />
//     </svg>
//   ),
// }

// const tiers = [
//   { name: 'Crescent', nights: 'Free to join', icon: 'crescent', cta: 'Join free',
//     text: 'Member rates, free Wi-Fi and points on spend. Join online, at any Moonlit hotel or at check-in.' },
//   { name: 'Half Moon', nights: '10 nights a year', icon: 'half', cta: 'View benefits',
//     text: 'Late check-out, a welcome drink and bonus points on every stay.' },
//   { name: 'Full Moon', nights: '30 nights a year', icon: 'full', cta: 'View benefits',
//     text: 'A room upgrade, breakfast and priority service, across all five Moonlit brands.' },
//   { name: 'Supermoon', nights: '60 nights a year', icon: 'super', cta: 'View benefits',
//     text: 'A suite upgrade, lounge access, a dedicated contact and partner perks.' },
// ]

// const prefersReducedMotion = () =>
//   typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// function usePerView() {
//   const get = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1)
//   const [v, setV] = useState(3)
//   useEffect(() => {
//     const on = () => setV(get())
//     on()
//     window.addEventListener('resize', on)
//     return () => window.removeEventListener('resize', on)
//   }, [])
//   return v
// }

// export default function MoonlitCircleTiers() {
//   const perView = usePerView()
//   const n = tiers.length
//   const max = Math.max(0, n - perView)
//   const [index, setIndex] = useState(0)
//   const touchX = useRef(null)

//   // Refs for animation
//   const sectionRef = useRef(null)
//   const headingRef = useRef(null)
//   const subtitleRef = useRef(null)
//   const carouselRef = useRef(null)
//   const trackRef = useRef(null)
//   const cardRefs = useRef([])
//   const dotsRef = useRef(null)
//   const footnoteRef = useRef(null)

//   useEffect(() => { setIndex((i) => Math.min(i, max)) }, [max])
//   const go = (i) => setIndex(Math.min(Math.max(i, 0), max))

//   // ---- Entrance animation via ScrollTrigger (run once) ----
//   useLayoutEffect(() => {
//     if (!sectionRef.current) return

//     const ctx = gsap.context(() => {
//       if (prefersReducedMotion()) {
//         gsap.set(
//           [
//             headingRef.current,
//             subtitleRef.current,
//             carouselRef.current,
//             dotsRef.current,
//             footnoteRef.current,
//             ...cardRefs.current,
//           ].filter(Boolean),
//           { opacity: 1, y: 0, scale: 1 }
//         )
//         return
//       }

//       const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

//       // Heading
//       if (headingRef.current) {
//         gsap.fromTo(
//           headingRef.current,
//           { opacity: 0, y: 30 },
//           { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: trigger }
//         )
//       }
//       // Subtitle
//       if (subtitleRef.current) {
//         gsap.fromTo(
//           subtitleRef.current,
//           { opacity: 0, y: 20 },
//           { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.1, scrollTrigger: trigger }
//         )
//       }
//       // Carousel wrapper fades in
//       if (carouselRef.current) {
//         gsap.fromTo(
//           carouselRef.current,
//           { opacity: 0 },
//           { opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.15, scrollTrigger: trigger }
//         )
//       }
//       // Cards stagger in with depth
//       const cards = cardRefs.current.filter(Boolean)
//       if (cards.length) {
//         gsap.fromTo(
//           cards,
//           { opacity: 0, y: 50, scale: 0.94 },
//           {
//             opacity: 1,
//             y: 0,
//             scale: 1,
//             duration: 0.85,
//             ease: 'power3.out',
//             stagger: 0.12,
//             delay: 0.2,
//             scrollTrigger: trigger,
//           }
//         )
//       }
//       // Dots + footnote
//       const tail = [dotsRef.current, footnoteRef.current].filter(Boolean)
//       if (tail.length) {
//         gsap.fromTo(
//           tail,
//           { opacity: 0, y: 12 },
//           {
//             opacity: 1,
//             y: 0,
//             duration: 0.5,
//             ease: 'power2.out',
//             stagger: 0.1,
//             delay: 0.6,
//             scrollTrigger: trigger,
//           }
//         )
//       }
//     }, sectionRef)

//     return () => ctx.revert()
//   }, [])

//   // ---- GSAP slide transition for carousel ----
//   useLayoutEffect(() => {
//     if (!trackRef.current) return
//     if (prefersReducedMotion()) {
//       gsap.set(trackRef.current, { xPercent: -(index * (100 / perView)) })
//       return
//     }
//     gsap.to(trackRef.current, {
//       xPercent: -(index * (100 / perView)),
//       duration: 0.65,
//       ease: 'power3.out',
//       overwrite: true,
//     })
//   }, [index, perView])

//   const arrow =
//     'absolute top-1/2 z-10 flex h-11 w-8 -translate-y-1/2 items-center justify-center bg-[#0B1B33]/85 text-[#F6F4EF] transition-colors hover:bg-[#C6A560] hover:text-[#0B1B33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] disabled:opacity-25 disabled:hover:bg-[#0B1B33]/85 disabled:hover:text-[#F6F4EF] sm:h-12 sm:w-10'

//   return (
//     <section
//       ref={sectionRef}
//       aria-labelledby="circle-title"
//       className="bg-[#F6F4EF] py-12 sm:py-16 lg:py-20"
//     >
//       <div className="px-4 sm:px-6 lg:px-12">
//         <h2
//           ref={headingRef}
//           id="circle-title"
//           className="text-center text-[26px] font-extrabold leading-tight text-[#0B1B33] sm:text-[30px]"
//         >
//           The Four Moonlit Circle Tiers
//         </h2>
//         <p
//           ref={subtitleRef}
//           className="mx-auto mt-3 max-w-xl text-center text-[15px] text-[#5F6B7A] sm:text-lg"
//         >
//           Rise through the moon phases, from Crescent to Supermoon.
//         </p>

//         <div
//           ref={carouselRef}
//           role="region"
//           aria-roledescription="carousel"
//           aria-label="Moonlit Circle tiers"
//           className="relative mt-8 sm:mt-12"
//           onKeyDown={(e) => {
//             if (e.key === 'ArrowLeft') go(index - 1)
//             if (e.key === 'ArrowRight') go(index + 1)
//           }}
//           onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
//           onTouchEnd={(e) => {
//             if (touchX.current == null) return
//             const dx = e.changedTouches[0].clientX - touchX.current
//             touchX.current = null
//             if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
//           }}
//         >
//           <button
//             type="button"
//             aria-label="Previous tiers"
//             disabled={index === 0}
//             onClick={() => go(index - 1)}
//             className={`${arrow} left-0`}
//           >
//             <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2">
//               <path d="M7 1 1.5 6 7 11z" fill="currentColor" />
//             </svg>
//           </button>
//           <button
//             type="button"
//             aria-label="Next tiers"
//             disabled={index >= max}
//             onClick={() => go(index + 1)}
//             className={`${arrow} right-0`}
//           >
//             <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2">
//               <path d="M1 1l5.5 5L1 11z" fill="currentColor" />
//             </svg>
//           </button>

//           <div className="mx-10 overflow-hidden sm:mx-12">
//             <ul
//               ref={trackRef}
//               className="flex will-change-transform"
//               style={{ transform: 'translateX(0)' }}
//             >
//               {tiers.map((t, idx) => {
//                 const visible = idx >= index && idx < index + perView
//                 return (
//                   <li
//                     key={t.name}
//                     role="group"
//                     aria-roledescription="slide"
//                     aria-label={`${idx + 1} of ${n}`}
//                     aria-hidden={!visible}
//                     {...(visible ? {} : { inert: '' })}
//                     className="flex shrink-0 grow-0 px-2 sm:px-3"
//                     style={{ flexBasis: `${100 / perView}%` }}
//                   >
//                     <article
//                       ref={(el) => (cardRefs.current[idx] = el)}
//                       className="flex w-full flex-col border border-[#5F6B7A]/25 bg-white px-6 pb-6 pt-8 text-center shadow-[0_6px_20px_rgba(11,27,51,.08)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(11,27,51,.14)] sm:px-8"
//                     >
//                       <div className="mx-auto text-[#C6A560]">{icons[t.icon]}</div>
//                       <h3 className="mt-4 text-[22px] font-bold leading-tight text-[#0B1B33] sm:text-[28px]">
//                         {t.name}
//                       </h3>
//                       <p className="mt-2 text-[20px] font-semibold uppercase tracking-wide text-[#A8842F]">
//                         {t.nights}
//                       </p>
//                       <div aria-hidden="true" className="mx-auto my-5 h-px w-16 bg-[#5F6B7A]/40" />
//                       <p className="text-[18px] leading-relaxed text-[#5F6B7A]">{t.text}</p>
//                       {/* <NavLink
//                         href="/coming-soon"
//                         className="mt-4 inline-block self-center text-[18px] text-[#152A4D] underline underline-offset-2 hover:text-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33]"
//                       >
//                         See how it works
//                       </NavLink> */}
//                       <div className="mt-auto pt-6">
//                         <NavLink
//                           href="/coming-soon"
//                           className="block border-2 border-[#A8842F] px-4 py-3 text-center text-[16px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2"
//                         >
//                           {t.cta}
//                         </NavLink>
//                       </div>
//                     </article>
//                   </li>
//                 )
//               })}
//             </ul>
//           </div>
//         </div>

//         {/* dots */}
//         <div
//           ref={dotsRef}
//           className="mt-6 flex items-center justify-center"
//           role="group"
//           aria-label="Choose position"
//         >
//           {Array.from({ length: max + 1 }).map((_, i) => (
//             <button
//               key={i}
//               type="button"
//               aria-label={`Show tiers from ${i + 1}`}
//               aria-current={i === index}
//               onClick={() => go(i)}
//               className="group p-2 focus-visible:outline-none"
//             >
//               <span
//                 className={`block h-2 w-2 rounded-full transition-colors group-focus-visible:ring-2 group-focus-visible:ring-[#0B1B33] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#F6F4EF] ${
//                   i === index ? 'bg-[#0B1B33]' : 'bg-[#5F6B7A]/40 group-hover:bg-[#5F6B7A]/70'
//                 }`}
//               />
//             </button>
//           ))}
//         </div>

//         <p ref={footnoteRef} className="mt-2 text-center text-[13px] text-[#5F6B7A]">
//           Full program terms will be published before launch.
//         </p>
//       </div>
//     </section>
//   )
// }


import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

const icon = 'h-[4.5rem] w-[4.5rem]'
const icons = {
  crescent: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" />
    </svg>
  ),
  half: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
    </svg>
  ),
  full: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
      <circle cx="12" cy="12" r="9" fill="currentColor" />
    </svg>
  ),
  super: (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={icon}>
      <circle cx="12" cy="12" r="6.5" fill="currentColor" />
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="12" cy="12" r="8.3" fill="none" stroke="currentColor" strokeWidth=".6" strokeOpacity=".6" />
    </svg>
  ),
}

const tiers = [
  { name: 'Crescent', nights: 'Free to join', icon: 'crescent', cta: 'Join free',
    text: 'Member rates, free Wi-Fi and points on spend. Join online, at any Moonlit hotel or at check-in.' },
  { name: 'Half Moon', nights: '10 nights a year', icon: 'half', cta: 'View benefits',
    text: 'Late check-out, a welcome drink and bonus points on every stay.' },
  { name: 'Full Moon', nights: '30 nights a year', icon: 'full', cta: 'View benefits',
    text: 'A room upgrade, breakfast and priority service, across all five Moonlit brands.' },
  { name: 'Supermoon', nights: '60 nights a year', icon: 'super', cta: 'View benefits',
    text: 'A suite upgrade, lounge access, a dedicated contact and partner perks.' },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function usePerView() {
  const get = () => (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1)
  const [v, setV] = useState(3)
  useEffect(() => {
    const on = () => setV(get())
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return v
}

export default function MoonlitCircleTiers() {
  const perView = usePerView()
  const n = tiers.length
  const max = Math.max(0, n - perView)
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const touchX = useRef(null)

  // Refs for animation
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const logoRef = useRef(null)
  const revealRef = useRef(null)
  const subtitleRef = useRef(null)
  const carouselRef = useRef(null)
  const trackRef = useRef(null)
  const cardRefs = useRef([])
  const dotsRef = useRef(null)
  const footnoteRef = useRef(null)

  useEffect(() => { setIndex((i) => Math.min(i, max)) }, [max])
  const go = (i) => setIndex(Math.min(Math.max(i, 0), max))

  // ---- Entrance animation for title + logo (on scroll, once) ----
  useLayoutEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: trigger }
      )
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, y: 20, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out', delay: 0.15, scrollTrigger: trigger }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // ---- Reveal animation when the logo is clicked ----
  useLayoutEffect(() => {
    if (!open || !revealRef.current || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean)
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo(carouselRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.35')
        .fromTo(
          cards,
          { opacity: 0, y: 50, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.12 },
          '-=0.35'
        )
        .fromTo(
          [dotsRef.current, footnoteRef.current].filter(Boolean),
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
          '-=0.4'
        )
    }, revealRef)

    return () => ctx.revert()
  }, [open])

  // ---- GSAP slide transition for carousel ----
  useLayoutEffect(() => {
    if (!open || !trackRef.current) return
    const xPercent = -(index * (100 / perView))
    if (prefersReducedMotion()) {
      gsap.set(trackRef.current, { xPercent })
      return
    }
    gsap.to(trackRef.current, { xPercent, duration: 0.65, ease: 'power3.out', overwrite: true })
  }, [index, perView, open])

  const arrow =
    'absolute top-1/2 z-10 flex h-11 w-8 -translate-y-1/2 items-center justify-center bg-[#0B1B33]/85 text-[#F6F4EF] transition-colors hover:bg-[#C6A560] hover:text-[#0B1B33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] disabled:opacity-25 disabled:hover:bg-[#0B1B33]/85 disabled:hover:text-[#F6F4EF] sm:h-12 sm:w-10'

  return (
    <section
      id="moonlit-circle"
      ref={sectionRef}
      aria-labelledby="circle-title"
      className="scroll-mt-20 bg-[#F6F4EF] py-12 sm:py-16 lg:py-20"
    >
      <div className="px-4 sm:px-6 lg:px-12">
        {/* 1. Title */}
        <h2
          ref={headingRef}
          id="circle-title"
          className="text-center text-[26px] font-extrabold leading-tight text-[#0B1B33] sm:text-[30px]"
        >
          Moonlit Circle Loyalty Program
        </h2>

        {/* 2. Logo (click to show the slider; once open it stays open) */}
<div ref={logoRef} className="mt-8 flex justify-center sm:mt-10">
  <button
    type="button"
    onClick={() => setOpen(true)}
    aria-expanded={open}
    aria-controls="circle-tiers"
    aria-label="Show Moonlit Circle tiers"
    className={`group flex flex-col items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F6F4EF] ${
      open ? 'cursor-default' : ''
    }`}
  >
    <img
      src="/images/loyaltyprogram.jpeg"
      alt="Moonlit Circle logo"
      className={`h-28 w-auto transition-transform duration-300 sm:h-36 ${
        open ? '' : 'group-hover:scale-105'
      }`}
    />
    {!open && (
      <span className="text-[13px] font-semibold uppercase tracking-widest text-[#A8842F]">
        Tap to view tiers
      </span>
    )}
  </button>
</div>

        {/* 3. Slider (only after logo click) */}
        {open && (
          <div id="circle-tiers" ref={revealRef}>
            <p
              ref={subtitleRef}
              className="mx-auto mt-8 max-w-xl text-center text-[15px] text-[#5F6B7A] sm:text-lg"
            >
              Rise through the moon phases, from Crescent to Supermoon.
            </p>

            <div
              ref={carouselRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Moonlit Circle tiers"
              className="relative mt-8 sm:mt-12"
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') go(index - 1)
                if (e.key === 'ArrowRight') go(index + 1)
              }}
              onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
              onTouchEnd={(e) => {
                if (touchX.current == null) return
                const dx = e.changedTouches[0].clientX - touchX.current
                touchX.current = null
                if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
              }}
            >
              <button
                type="button"
                aria-label="Previous tiers"
                disabled={index === 0}
                onClick={() => go(index - 1)}
                className={`${arrow} left-0`}
              >
                <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2">
                  <path d="M7 1 1.5 6 7 11z" fill="currentColor" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next tiers"
                disabled={index >= max}
                onClick={() => go(index + 1)}
                className={`${arrow} right-0`}
              >
                <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2">
                  <path d="M1 1l5.5 5L1 11z" fill="currentColor" />
                </svg>
              </button>

              <div className="mx-10 overflow-hidden sm:mx-12">
                <ul ref={trackRef} className="flex will-change-transform">
                  {tiers.map((t, idx) => {
                    const visible = idx >= index && idx < index + perView
                    return (
                      <li
                        key={t.name}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${idx + 1} of ${n}`}
                        aria-hidden={!visible}
                        {...(visible ? {} : { inert: '' })}
                        className="flex shrink-0 grow-0 px-2 sm:px-3"
                        style={{ flexBasis: `${100 / perView}%` }}
                      >
                        <article
                          ref={(el) => (cardRefs.current[idx] = el)}
                          className="flex w-full flex-col border border-[#5F6B7A]/25 bg-white px-6 pb-6 pt-8 text-center shadow-[0_6px_20px_rgba(11,27,51,.08)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(11,27,51,.14)] sm:px-8"
                        >
                          <div className="mx-auto text-[#C6A560]">{icons[t.icon]}</div>
                          <h3 className="mt-4 text-[22px] font-bold leading-tight text-[#0B1B33] sm:text-[28px]">
                            {t.name}
                          </h3>
                          <p className="mt-2 text-[20px] font-semibold uppercase tracking-wide text-[#A8842F]">
                            {t.nights}
                          </p>
                          <div aria-hidden="true" className="mx-auto my-5 h-px w-16 bg-[#5F6B7A]/40" />
                          <p className="text-[18px] leading-relaxed text-[#5F6B7A]">{t.text}</p>
                          <div className="mt-auto pt-6">
                            <NavLink
                              href="/coming-soon"
                              className="block border-2 border-[#A8842F] px-4 py-3 text-center text-[16px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2"
                            >
                              {t.cta}
                            </NavLink>
                          </div>
                        </article>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>

            {/* dots */}
            <div
              ref={dotsRef}
              className="mt-6 flex items-center justify-center"
              role="group"
              aria-label="Choose position"
            >
              {Array.from({ length: max + 1 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show tiers from ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className="group p-2 focus-visible:outline-none"
                >
                  <span
                    className={`block h-2 w-2 rounded-full transition-colors group-focus-visible:ring-2 group-focus-visible:ring-[#0B1B33] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#F6F4EF] ${
                      i === index ? 'bg-[#0B1B33]' : 'bg-[#5F6B7A]/40 group-hover:bg-[#5F6B7A]/70'
                    }`}
                  />
                </button>
              ))}
            </div>

            <p ref={footnoteRef} className="mt-2 text-center text-[13px] text-[#5F6B7A]">
              Full program terms will be published before launch.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}