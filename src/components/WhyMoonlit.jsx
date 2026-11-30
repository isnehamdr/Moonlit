// import { useRef, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const icons = {
//   globe: (
//     <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
//       <circle cx="24" cy="24" r="20" fill="currentColor" />
//       <g fill="none" stroke="#F6F4EF" strokeWidth="2.2" strokeLinecap="round">
//         <path d="M4 24h40" />
//         <path d="M24 4c8 7 8 33 0 40M24 4c-8 7-8 33 0 40" />
//       </g>
//     </svg>
//   ),
//   chart: (
//     <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
//       <rect x="5" y="26" width="9" height="16" rx="1.5" fill="currentColor" />
//       <rect x="19.5" y="16" width="9" height="26" rx="1.5" fill="currentColor" />
//       <rect x="34" y="6" width="9" height="36" rx="1.5" fill="currentColor" />
//     </svg>
//   ),
//   custom: (
//     <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
//       <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
//         <path d="M6 12h36M6 24h36M6 36h36" />
//       </g>
//       <g fill="currentColor" stroke="#F6F4EF" strokeWidth="3">
//         <circle cx="16" cy="12" r="5" />
//         <circle cx="32" cy="24" r="5" />
//         <circle cx="20" cy="36" r="5" />
//       </g>
//     </svg>
//   ),
//   growth: (
//     <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
//       <path d="M5 40h38" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
//       <path d="M7 30 18 19l8 8 13-14" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
//       <path d="M30 11h11v11z" fill="currentColor" />
//     </svg>
//   ),
//   moon: (
//     <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
//       <path d="M41 26.5A18 18 0 1 1 21.5 7 14 14 0 0 0 41 26.5z" fill="currentColor" />
//     </svg>
//   ),
// }

// const features = [
//   { icon: 'globe', title: 'Global and local expertise', text: "International standards applied with a real understanding of Nepal's market." },
//   { icon: 'chart', title: 'Data-driven decisions', text: 'Every operating change backed by metrics.' },
//   { icon: 'custom', title: 'Customised solutions', text: 'Strategies built for your asset, not one-size-fits-all playbooks.' },
//   { icon: 'growth', title: 'A focus on return', text: 'Protecting your capital and growing your profit.' },
//   { icon: 'moon', title: 'Long-term commitment', text: 'A partner through every season and market cycle.' },
// ]

// const prefersReducedMotion = () =>
//   typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// export default function WhyMoonlit() {
//   const sectionRef = useRef(null)
//   const headingRef = useRef(null)
//   const subRef = useRef(null)
//   const itemRefs = useRef([])
//   const iconRefs = useRef([])

//   useLayoutEffect(() => {
//     if (!sectionRef.current) return

//     const ctx = gsap.context(() => {
//       // ---- Reduced motion: show everything ----
//       if (prefersReducedMotion()) {
//         gsap.set(
//           [headingRef.current, subRef.current, ...itemRefs.current, ...iconRefs.current].filter(Boolean),
//           { opacity: 1, y: 0, scale: 1 }
//         )
//         return
//       }

//       const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

//       // ---- Heading + subtitle ----
//       if (headingRef.current) {
//         gsap.fromTo(
//           headingRef.current,
//           { opacity: 0, y: 26 },
//           { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: trigger }
//         )
//       }
//       if (subRef.current) {
//         gsap.fromTo(
//           subRef.current,
//           { opacity: 0, y: 20 },
//           { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.1, scrollTrigger: trigger }
//         )
//       }

//       // ---- Feature cards: stagger up ----
//       const items = itemRefs.current.filter(Boolean)
//       if (items.length) {
//         gsap.fromTo(
//           items,
//           { opacity: 0, y: 36, scale: 0.96 },
//           {
//             opacity: 1,
//             y: 0,
//             scale: 1,
//             duration: 0.75,
//             ease: 'power3.out',
//             stagger: 0.1,
//             delay: 0.2,
//             scrollTrigger: trigger,
//           }
//         )
//       }

//       // ---- Icons: pop in slightly after their card ----
//       const icons = iconRefs.current.filter(Boolean)
//       if (icons.length) {
//         gsap.fromTo(
//           icons,
//           { opacity: 0, scale: 0.5, rotate: -12 },
//           {
//             opacity: 1,
//             scale: 1,
//             rotate: 0,
//             duration: 0.6,
//             ease: 'back.out(2)',
//             stagger: 0.1,
//             delay: 0.35,
//             scrollTrigger: trigger,
//           }
//         )
//       }
//     }, sectionRef)

//     return () => ctx.revert()
//   }, [])

//   return (
//     <section
//       ref={sectionRef}
//       aria-labelledby="why-title"
//       className="bg-[#F6F4EF] py-14 sm:py-20 lg:py-24"
//     >
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-4">
//         {/* heading */}
//         <div className="mx-auto max-w-3xl text-center">
//           <h2
//             ref={headingRef}
//             id="why-title"
//             className="text-[28px] font-bold leading-tight text-[#0B1B33] sm:text-[36px] lg:text-[44px]"
//           >
//             Why Owners Choose Moonlit
//           </h2>
//           <p
//             ref={subRef}
//             className="mt-4 text-[15px] leading-relaxed text-[#5F6B7A] sm:text-base lg:text-[17px]"
//           >
//             For owners who expect their asset to be protected, not merely managed. One accountable team, from first
//             sketch to sustained performance.
//           </p>
//         </div>

//         {/* features */}
//         <ul className="mt-12 flex flex-wrap justify-center gap-y-12 sm:mt-16 lg:mt-20">
//           {features.map((f, i) => (
//             <li
//               key={f.title}
//               ref={(el) => (itemRefs.current[i] = el)}
//               className="group w-full px-4 text-center sm:w-1/2 lg:w-1/3 lg:px-6"
//             >
//               <div
//                 ref={(el) => (iconRefs.current[i] = el)}
//                 className="mx-auto flex h-12 items-center justify-center text-[#C6A560] transition-colors duration-300 group-hover:text-[#A8842F]"
//               >
//                 {icons[f.icon]}
//               </div>
//               <h3 className="mt-5 text-[22px] font-bold leading-snug text-[#0B1B33] sm:text-[24px]">
//                 {f.title}
//               </h3>
//               <div
//                 aria-hidden="true"
//                 className="mx-auto my-4 h-px w-24 bg-[#5F6B7A]/35 transition-all duration-300 group-hover:w-32 group-hover:bg-[#C6A560]/60"
//               />
//               <p className="mx-auto max-w-xs text-[15px] leading-relaxed text-[#5F6B7A] sm:text-base">
//                 {f.text}
//               </p>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </section>
//   )
// }
import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const icons = {
  globe: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
      <circle cx="24" cy="24" r="20" fill="currentColor" />
      <g fill="none" stroke="#F6F4EF" strokeWidth="2.2" strokeLinecap="round">
        <path d="M4 24h40" />
        <path d="M24 4c8 7 8 33 0 40M24 4c-8 7-8 33 0 40" />
      </g>
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
      <rect x="5" y="26" width="9" height="16" rx="1.5" fill="currentColor" />
      <rect x="19.5" y="16" width="9" height="26" rx="1.5" fill="currentColor" />
      <rect x="34" y="6" width="9" height="36" rx="1.5" fill="currentColor" />
    </svg>
  ),
  custom: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round">
        <path d="M6 12h36M6 24h36M6 36h36" />
      </g>
      <g fill="currentColor" stroke="#F6F4EF" strokeWidth="3">
        <circle cx="16" cy="12" r="5" />
        <circle cx="32" cy="24" r="5" />
        <circle cx="20" cy="36" r="5" />
      </g>
    </svg>
  ),
  growth: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
      <path d="M5 40h38" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M7 30 18 19l8 8 13-14" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 11h11v11z" fill="currentColor" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
      <path d="M41 26.5A18 18 0 1 1 21.5 7 14 14 0 0 0 41 26.5z" fill="currentColor" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
      <path d="M24 4 6 11v13c0 11.5 7.7 18.7 18 21 10.3-2.3 18-9.5 18-21V11L24 4z" fill="currentColor" />
      <path d="m16 24 6 6 10-12" fill="none" stroke="#F6F4EF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  people: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
      <circle cx="18" cy="16" r="7" fill="currentColor" />
      <circle cx="33" cy="18" r="5.5" fill="currentColor" />
      <path d="M6 40c0-6.6 5.4-12 12-12s12 5.4 12 12v2H6v-2z" fill="currentColor" />
      <path d="M31 29c5.5 0 10 4.5 10 10v3h-8v-3c0-3.6-1.2-6.9-3.2-9.4.4-.1.8-.1 1.2-.1z" fill="currentColor" />
    </svg>
  ),
  handshake: (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-11 w-11 sm:h-12 sm:w-12">
      <path d="M4 20h10l6-6 8 8-4 4 6 6 8-8 6 6v10H24l-6-6-4 4H4V20z" fill="currentColor" />
    </svg>
  ),
}

const features = [
  {
    icon: 'globe',
    title: 'International expertise',
    text: 'With local market knowledge.',
  },
  {
    icon: 'chart',
    title: 'Proven leadership',
    text: 'From globally recognized hotel brands.',
  },
  {
    icon: 'shield',
    title: 'Owner-focused',
    text: 'A management approach built around your asset.',
  },
  {
    icon: 'growth',
    title: 'Data-driven',
    text: 'Revenue and profitability strategies.',
  },
  {
    icon: 'moon',
    title: 'Sustainable growth',
    text: 'For your business and its community.',
  },
  {
    icon: 'custom',
    title: 'Customized solutions',
    text: 'Operations that fit your asset.',
  },
  {
    icon: 'handshake',
    title: 'Long-term partnerships',
    text: 'Strategic partners through every cycle.',
  },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function WhyMoonlit() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const subRef = useRef(null)
  const itemRefs = useRef([])
  const iconRefs = useRef([])

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // ---- Reduced motion: show everything ----
      if (prefersReducedMotion()) {
        gsap.set(
          [headingRef.current, subRef.current, ...itemRefs.current, ...iconRefs.current].filter(Boolean),
          { opacity: 1, y: 0, scale: 1 }
        )
        return
      }

      const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

      // ---- Heading + subtitle ----
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: trigger }
        )
      }
      if (subRef.current) {
        gsap.fromTo(
          subRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.1, scrollTrigger: trigger }
        )
      }

      // ---- Feature cards: stagger up ----
      const items = itemRefs.current.filter(Boolean)
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 36, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.1,
            delay: 0.2,
            scrollTrigger: trigger,
          }
        )
      }

      // ---- Icons: pop in slightly after their card ----
      const iconsEls = iconRefs.current.filter(Boolean)
      if (iconsEls.length) {
        gsap.fromTo(
          iconsEls,
          { opacity: 0, scale: 0.5, rotate: -12 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.6,
            ease: 'back.out(2)',
            stagger: 0.1,
            delay: 0.35,
            scrollTrigger: trigger,
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-title"
      className="bg-[#F6F4EF] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-4">
        {/* heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
            ref={headingRef}
            id="why-title"
            className="text-[28px] font-bold leading-tight text-[#0B1B33] sm:text-[36px] lg:text-[44px]"
          >
            Why Partner With Us
          </h2>
          <p
            ref={subRef}
            className="mt-4 text-[15px] leading-relaxed text-[#5F6B7A] sm:text-base lg:text-[17px]"
          >
            Owner-focused, from day one.
          </p>
        </div>

        {/* features */}
        <ul className="mt-12 flex flex-wrap justify-center gap-y-12 sm:mt-16 lg:mt-20">
          {features.map((f, i) => (
            <li
              key={f.title}
              ref={(el) => (itemRefs.current[i] = el)}
              className="group w-full px-4 text-center sm:w-1/2 lg:w-1/3 lg:px-6"
            >
              <div
                ref={(el) => (iconRefs.current[i] = el)}
                className="mx-auto flex h-12 items-center justify-center text-[#C6A560] transition-colors duration-300 group-hover:text-[#A8842F]"
              >
                {icons[f.icon]}
              </div>
              <h3 className="mt-5 text-[22px] font-bold leading-snug text-[#0B1B33] sm:text-[24px]">
                {f.title}
              </h3>
              <div
                aria-hidden="true"
                className="mx-auto my-4 h-px w-24 bg-[#5F6B7A]/35 transition-all duration-300 group-hover:w-32 group-hover:bg-[#C6A560]/60"
              />
              <p className="mx-auto max-w-xs text-[15px] leading-relaxed text-[#5F6B7A] sm:text-base">
                {f.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}