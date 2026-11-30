// // const NavLink = ({ href, children, ...props }) => (
// //   <a href={href} {...props}>{children}</a>
// // )

// // // `detail` shows as a tooltip on hover, so the section stays short
// // const facts = [
// //   { value: '50+', label: 'Years of combined leadership', detail: 'Experience behind every property we guide.' },
// //   { value: '3', label: 'Senior leaders', detail: 'President & CEO, Vice President and Director.' },
// //   { value: '3', label: 'Lifecycle phases', detail: 'Planning & Development, Pre-Opening & Positioning, Full-Scale Operations.' },
// //   { value: '4', label: 'Operating disciplines', detail: 'Foundation, People, Finance and Growth.' },
// //   { value: '5', label: 'Hotel brands', detail: 'Moonlit Grand, Sanctuary, Select, Inn and Hearth.' },
// //   { value: '4', label: 'Loyalty tiers', detail: 'Crescent, Half Moon, Full Moon and Supermoon.' },
// // ]

// // export default function KeyFacts() {
// //   return (
// //     <section aria-labelledby="facts-title" className="bg-[#F6F4EF] pt-10 pb-4 sm:pt-12 lg:pt-14 lg:pb-6">
// //       <div className="px-4 sm:px-6 lg:px-12">
// //         {/* heading */}
// //         <div className="mx-auto max-w-2xl text-center">
// //           <h2 id="facts-title" className="text-[22px] font-bold leading-tight text-[#0B1B33] sm:text-[26px] lg:text-[30px]">
// //             Key Facts
// //           </h2>
// //           <p className="mt-2 text-[14px] leading-relaxed text-[#5F6B7A] sm:text-[15px]">
// //             A Kathmandu-based hotel management, franchise and consulting company. Global standards, local soul.
// //           </p>
// //         </div>

// //         {/* facts: thin ruled grid (the 1px gaps show the line colour) */}
// //         <ul className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-px border-y border-[#5F6B7A]/25 bg-[#5F6B7A]/25 sm:mt-8 sm:grid-cols-3 lg:grid-cols-6">
// //           {facts.map((f) => (
// //             <li key={f.label} title={f.detail} className="flex flex-col items-center bg-[#F6F4EF] px-3 py-5 text-center sm:py-6 lg:px-4 lg:py-7">
// //               <p className="text-[32px] font-bold leading-none text-[#0B1B33] sm:text-[40px] lg:text-[44px]">{f.value}</p>
// //               <div aria-hidden="true" className="my-2.5 h-0.5 w-8 bg-[#C6A560]" />
// //               <p className="max-w-[11rem] text-[13px] font-semibold leading-snug text-[#0B1B33] sm:text-[14px]">{f.label}</p>
// //               <span className="sr-only">{f.detail}</span>
// //             </li>
// //           ))}
// //         </ul>
// //       </div>

// //       {/* bar with a notch, full width */}
// //       <div className="relative mt-8 border-t border-[#5F6B7A]/30 sm:mt-10">
// //         <span aria-hidden="true" className="absolute -top-[9px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[#5F6B7A]/30 bg-[#F6F4EF]" />
// //         <NavLink href="/about"
// //           className="mx-auto block w-fit px-6 py-4 text-[15px] font-medium text-[#152A4D] underline-offset-4 hover:text-[#A8842F] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] sm:text-[16px]">
// //           About Moonlit Hotels &amp; Resorts
// //         </NavLink>
// //       </div>
// //     </section>
// //   )
// // }


// import { useRef, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const NavLink = ({ href, children, ...props }) => (
//   <a href={href} {...props}>{children}</a>
// )

// // `detail` shows as a tooltip on hover, so the section stays short
// const facts = [
//   { value: '50+', numeric: 50, suffix: '+', label: 'Years of combined leadership', detail: 'Experience behind every property we guide.' },
//   { value: '3',   numeric: 3,  suffix: '',  label: 'Senior leaders', detail: 'President & CEO, Vice President and Director.' },
//   { value: '3',   numeric: 3,  suffix: '',  label: 'Lifecycle phases', detail: 'Planning & Development, Pre-Opening & Positioning, Full-Scale Operations.' },
//   { value: '4',   numeric: 4,  suffix: '',  label: 'Operating disciplines', detail: 'Foundation, People, Finance and Growth.' },
//   { value: '5',   numeric: 5,  suffix: '',  label: 'Hotel brands', detail: 'Moonlit Grand, Sanctuary, Select, Inn and Hearth.' },
//   { value: '4',   numeric: 4,  suffix: '',  label: 'Loyalty tiers', detail: 'Crescent, Half Moon, Full Moon and Supermoon.' },
// ]

// const prefersReducedMotion = () =>
//   typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// export default function KeyFacts() {
//   const sectionRef = useRef(null)
//   const headingRef = useRef(null)
//   const subtitleRef = useRef(null)
//   const listRef = useRef(null)
//   const itemRefs = useRef([])
//   const valueRefs = useRef([])
//   const footerRef = useRef(null)

//   useLayoutEffect(() => {
//     if (!sectionRef.current) return

//     const ctx = gsap.context(() => {
//       // ---- Reduced motion: just show everything ----
//       if (prefersReducedMotion()) {
//         gsap.set(
//           [headingRef.current, subtitleRef.current, listRef.current, footerRef.current, ...itemRefs.current].filter(Boolean),
//           { opacity: 1, y: 0, x: 0 }
//         )
//         valueRefs.current.forEach((el, i) => {
//           if (el) el.textContent = facts[i].value
//         })
//         return
//       }

//       const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

//       // ---- Heading + subtitle ----
//       if (headingRef.current) {
//         gsap.fromTo(
//           headingRef.current,
//           { opacity: 0, y: 24 },
//           { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: trigger }
//         )
//       }
//       if (subtitleRef.current) {
//         gsap.fromTo(
//           subtitleRef.current,
//           { opacity: 0, y: 18 },
//           { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', delay: 0.1, scrollTrigger: trigger }
//         )
//       }

//       // ---- Grid list container fade ----
//       if (listRef.current) {
//         gsap.fromTo(
//           listRef.current,
//           { opacity: 0 },
//           { opacity: 1, duration: 0.4, ease: 'power2.out', delay: 0.15, scrollTrigger: trigger }
//         )
//       }

//       // ---- Individual cards: stagger up + soft scale ----
//       const items = itemRefs.current.filter(Boolean)
//       if (items.length) {
//         gsap.fromTo(
//           items,
//           { opacity: 0, y: 30, scale: 0.96 },
//           {
//             opacity: 1,
//             y: 0,
//             scale: 1,
//             duration: 0.7,
//             ease: 'power3.out',
//             stagger: 0.08,
//             delay: 0.2,
//             scrollTrigger: trigger,
//           }
//         )

//         // ---- Number counters ----
//         valueRefs.current.forEach((el, i) => {
//           if (!el) return
//           const data = facts[i]
//           const obj = { n: 0 }
//           el.textContent = '0' + data.suffix
//           gsap.to(obj, {
//             n: data.numeric,
//             duration: 1.4,
//             ease: 'power2.out',
//             delay: 0.35 + i * 0.08,
//             scrollTrigger: trigger,
//             onUpdate: () => {
//               el.textContent = Math.round(obj.n) + data.suffix
//             },
//           })
//         })
//       }

//       // ---- Footer link ----
//       if (footerRef.current) {
//         gsap.fromTo(
//           footerRef.current,
//           { opacity: 0, y: 14 },
//           {
//             opacity: 1,
//             y: 0,
//             duration: 0.55,
//             ease: 'power2.out',
//             delay: 0.7,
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
//       aria-labelledby="facts-title"
//       className="bg-[#F6F4EF] pb-4 pt-10 sm:pt-12 lg:pb-6 lg:pt-14"
//     >
//       <div className="px-4 sm:px-6 lg:px-12">
//         {/* heading */}
//         <div className="mx-auto max-w-2xl text-center">
//           <h2
//             ref={headingRef}
//             id="facts-title"
//             className="text-[22px] font-bold leading-tight text-[#0B1B33] sm:text-[26px] lg:text-[30px]"
//           >
//             Key Facts
//           </h2>
//           <p
//             ref={subtitleRef}
//             className="mt-2 text-[14px] leading-relaxed text-[#5F6B7A] sm:text-[15px]"
//           >
//             A Kathmandu-based hotel management, franchise and consulting company. Global standards,
//             local soul.
//           </p>
//         </div>

//         {/* facts grid */}
//         <ul
//           ref={listRef}
//           className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-px border-y border-[#5F6B7A]/25 bg-[#5F6B7A]/25 sm:mt-8 sm:grid-cols-3 lg:grid-cols-6"
//         >
//           {facts.map((f, i) => (
//             <li
//               key={f.label}
//               ref={(el) => (itemRefs.current[i] = el)}
//               title={f.detail}
//               className="group flex flex-col items-center bg-[#F6F4EF] px-3 py-5 text-center transition-colors duration-300 hover:bg-white sm:py-6 lg:px-4 lg:py-7"
//             >
//               <p
//                 ref={(el) => (valueRefs.current[i] = el)}
//                 className="text-[32px] font-bold leading-none text-[#0B1B33] sm:text-[40px] lg:text-[44px]"
//                 aria-label={f.value}
//               >
//                 {f.value}
//               </p>
//               <div
//                 aria-hidden="true"
//                 className="my-2.5 h-0.5 w-8 bg-[#C6A560] transition-all duration-300 group-hover:w-12"
//               />
//               <p className="max-w-[11rem] text-[13px] font-semibold leading-snug text-[#0B1B33] sm:text-[14px]">
//                 {f.label}
//               </p>
//               <span className="sr-only">{f.detail}</span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* bar with a notch */}
//       <div
//         ref={footerRef}
//         className="relative mt-8 border-t border-[#5F6B7A]/30 sm:mt-10"
//       >
//         <span
//           aria-hidden="true"
//           className="absolute -top-[9px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[#5F6B7A]/30 bg-[#F6F4EF]"
//         />
//         <NavLink
//           href="/about"
//           className="mx-auto block w-fit px-6 py-4 text-[15px] font-medium text-[#152A4D] underline-offset-4 hover:text-[#A8842F] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] sm:text-[16px]"
//         >
//           About Moonlit Hotels &amp; Resorts
//         </NavLink>
//       </div>
//     </section>
//   )
// }



import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

// `detail` shows as a tooltip on hover, so the section stays short.
// Order matches the requested layout: brands, tiers, phases, leadership.
const facts = [
  { value: '5',   numeric: 5,  suffix: '',  label: 'Hotel brands', detail: 'Moonlit Grand, Sanctuary, Select, Inn and Hearth.' },
  { value: '4',   numeric: 4,  suffix: '',  label: 'Moonlit Circle tiers', detail: 'Crescent, Half Moon, Full Moon and Supermoon.' },
  { value: '3',   numeric: 3,  suffix: '',  label: 'Lifecycle phases', detail: 'Planning & Development, Pre-Opening & Positioning, Full-Scale Operations.' },
  { value: '50+', numeric: 50, suffix: '+', label: 'Years of combined leadership', detail: 'Experience behind every property we guide.' },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function KeyFacts() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const subtitleRef = useRef(null)
  const listRef = useRef(null)
  const itemRefs = useRef([])
  const valueRefs = useRef([])
  const footerRef = useRef(null)

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // ---- Reduced motion: just show everything ----
      if (prefersReducedMotion()) {
        gsap.set(
          [headingRef.current, subtitleRef.current, listRef.current, footerRef.current, ...itemRefs.current].filter(Boolean),
          { opacity: 1, y: 0, x: 0 }
        )
        valueRefs.current.forEach((el, i) => {
          if (el) el.textContent = facts[i].value
        })
        return
      }

      const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

      // ---- Heading + subtitle ----
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: trigger }
        )
      }
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', delay: 0.1, scrollTrigger: trigger }
        )
      }

      // ---- Grid list container fade ----
      if (listRef.current) {
        gsap.fromTo(
          listRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: 'power2.out', delay: 0.15, scrollTrigger: trigger }
        )
      }

      // ---- Individual cards: stagger up + soft scale ----
      const items = itemRefs.current.filter(Boolean)
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 30, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.08,
            delay: 0.2,
            scrollTrigger: trigger,
          }
        )

        // ---- Number counters ----
        valueRefs.current.forEach((el, i) => {
          if (!el) return
          const data = facts[i]
          const obj = { n: 0 }
          el.textContent = '0' + data.suffix
          gsap.to(obj, {
            n: data.numeric,
            duration: 1.4,
            ease: 'power2.out',
            delay: 0.35 + i * 0.08,
            scrollTrigger: trigger,
            onUpdate: () => {
              el.textContent = Math.round(obj.n) + data.suffix
            },
          })
        })
      }

      // ---- Footer link ----
      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            delay: 0.7,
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
      aria-labelledby="facts-title"
      className="bg-[#F6F4EF] pb-4 pt-10 sm:pt-12 lg:pb-6 lg:pt-14"
    >
      <div className="px-4 sm:px-6 lg:px-12">
        {/* heading */}
        {/* <div className="mx-auto max-w-2xl text-center">
          <h2
            ref={headingRef}
            id="facts-title"
            className="text-[22px] font-bold leading-tight text-[#0B1B33] sm:text-[26px] lg:text-[30px]"
          >
            Key Facts
          </h2>
          <p
            ref={subtitleRef}
            className="mt-2 text-[14px] leading-relaxed text-[#5F6B7A] sm:text-[15px]"
          >
            A Kathmandu-based hotel management, franchise and consulting company. Global standards,
            local soul.
          </p>
        </div> */}

        {/* facts grid: 2 columns on mobile, 4 on tablet and up */}
        <ul
          ref={listRef}
          className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-px border-y border-[#5F6B7A]/25 bg-[#5F6B7A]/25 sm:mt-8 md:grid-cols-4"
        >
          {facts.map((f, i) => (
            <li
              key={f.label}
              ref={(el) => (itemRefs.current[i] = el)}
              title={f.detail}
              className="group flex flex-col items-center bg-[#F6F4EF] px-3 py-5 text-center transition-colors duration-300 hover:bg-white sm:px-4 sm:py-6 lg:px-5 lg:py-8"
            >
              <p
                ref={(el) => (valueRefs.current[i] = el)}
                className="text-[32px] font-bold leading-none text-[#0B1B33] sm:text-[40px] lg:text-[48px]"
                aria-label={f.value}
              >
                {f.value}
              </p>
              <div
                aria-hidden="true"
                className="my-2.5 h-0.5 w-8 bg-[#C6A560] transition-all duration-300 group-hover:w-12"
              />
              <p className="max-w-[11rem] text-[13px] font-semibold leading-snug text-[#0B1B33] sm:text-[14px]">
                {f.label}
              </p>
              <span className="sr-only">{f.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* bar with a notch */}
      {/* <div
        ref={footerRef}
        className="relative mt-8 border-t border-[#5F6B7A]/30 sm:mt-10"
      >
        <span
          aria-hidden="true"
          className="absolute -top-[9px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[#5F6B7A]/30 bg-[#F6F4EF]"
        />
        <NavLink
          href="/about"
          className="mx-auto block w-fit px-6 py-4 text-[15px] font-medium text-[#152A4D] underline-offset-4 hover:text-[#A8842F] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] sm:text-[16px]"
        >
          About Moonlit Hotels &amp; Resorts
        </NavLink>
      </div> */}
    </section>
  )
}