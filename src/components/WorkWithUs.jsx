// import { useRef, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const NavLink = ({ href, children, ...props }) => (
//   <a href={href} {...props}>{children}</a>
// )

// /* -------------------- The five services -------------------- */
// const services = [
//   {
//     number: '01',
//     title: 'Management',
//     text: 'We run the hotel or resort under a management agreement: team, systems, standards and monthly reporting to you.',
//     href: '/services/management',
//   },
//   {
//     number: '02',
//     title: 'Asset management',
//     text: 'We protect and grow asset value for owners and investors: performance oversight, budgets, capital planning and clear reporting.',
//     href: '/services/asset-management',
//   },
//   {
//     number: '03',
//     title: 'Consulting & pre-opening',
//     text: 'Development and feasibility, concept, SOPs, recruitment and training, ready for opening day.',
//     href: '/services/consulting',
//   },
//   {
//     number: '04',
//     title: 'Conversion & rebranding',
//     text: 'Rebranding and repositioning: an improvement plan and relaunch under your name or a Moonlit brand.',
//     href: '/services/conversion',
//   },
//   {
//     number: '05',
//     title: 'Franchise',
//     text: 'Operate your hotel under a Moonlit brand, with our standards, training, distribution and audits.',
//     href: '/services/franchise',
//   },
// ]

// /* -------------------- The full expertise list -------------------- */
// const expertise = [
//   'Hotel & Resort Management',
//   'Franchise Development',
//   'Asset Management',
//   'Hotel Development & Feasibility Studies',
//   'Pre-opening Management',
//   'Revenue Management & Commercial Strategy',
//   'Sales & Marketing',
//   'Food & Beverage Operations',
//   'Financial Planning & Cost Optimization',
//   'Standard Operating Procedures (SOPs)',
//   'Quality Assurance & Brand Standards',
//   'Staff Recruitment, Training & Leadership Development',
//   'Hotel Rebranding & Repositioning',
//   'Hospitality Consulting',
// ]

// const prefersReducedMotion = () =>
//   typeof window !== 'undefined' &&
//   window.matchMedia('(prefers-reduced-motion: reduce)').matches

// /* -------------------- Service card -------------------- */
// function ServiceCard({ service, index }) {
//   const cardRef = useRef(null)

//   useLayoutEffect(() => {
//     if (!cardRef.current) return
//     if (prefersReducedMotion()) return

//     gsap.fromTo(
//       cardRef.current,
//       { opacity: 0, y: 30 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.6,
//         ease: 'power3.out',
//         delay: index * 0.08,
//         scrollTrigger: {
//           trigger: cardRef.current,
//           start: 'top 88%',
//           once: true,
//         },
//       }
//     )
//   }, [index])

//   return (
//     <NavLink
//       href={service.href}
//       ref={cardRef}
//       className="group relative flex flex-col border-t-2 border-[#C6A560]/40 bg-[#F6F4EF] p-6 transition-colors hover:border-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] sm:p-7 lg:p-8"
//     >
//       <span className="text-[13px] font-bold tracking-[0.2em] text-[#A8842F]">
//         {service.number}
//       </span>
//       <h3 className="mt-3 text-[20px] font-extrabold italic leading-tight tracking-[-0.01em] text-[#0B1B33] sm:text-[22px] lg:text-[24px]">
//         {service.title}
//       </h3>
//       <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#5F6B7A] sm:text-[15px]">
//         {service.text}
//       </p>
//       <span
//         aria-hidden="true"
//         className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.15em] text-[#0B1B33] transition-colors group-hover:text-[#A8842F]"
//       >
//         Learn more
//         <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
//           <path d="M1 6h9M6 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
//         </svg>
//       </span>
//     </NavLink>
//   )
// }

// /* -------------------- Main section -------------------- */
// export default function WorkWithUs() {
//   const sectionRef = useRef(null)
//   const introRef = useRef(null)
//   const listRef = useRef(null)
//   const ctaRef = useRef(null)

//   useLayoutEffect(() => {
//     if (!sectionRef.current) return

//     const ctx = gsap.context(() => {
//       if (prefersReducedMotion()) {
//         gsap.set(
//           [introRef.current, listRef.current, ctaRef.current].filter(Boolean),
//           { opacity: 1, y: 0 }
//         )
//         return
//       }

//       const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

//       if (introRef.current) {
//         gsap.fromTo(
//           introRef.current,
//           { opacity: 0, y: 30 },
//           { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: trigger }
//         )
//       }

//       if (listRef.current) {
//         const items = listRef.current.querySelectorAll('li')
//         if (items.length) {
//           gsap.fromTo(
//             items,
//             { opacity: 0, y: 16 },
//             {
//               opacity: 1,
//               y: 0,
//               duration: 0.5,
//               ease: 'power2.out',
//               stagger: 0.05,
//               scrollTrigger: { trigger: listRef.current, start: 'top 88%', once: true },
//             }
//           )
//         }
//       }

//       if (ctaRef.current) {
//         gsap.fromTo(
//           ctaRef.current,
//           { opacity: 0, y: 20 },
//           {
//             opacity: 1,
//             y: 0,
//             duration: 0.6,
//             ease: 'power3.out',
//             delay: 0.2,
//             scrollTrigger: { trigger: ctaRef.current, start: 'top 92%', once: true },
//           }
//         )
//       }
//     }, sectionRef)

//     return () => ctx.revert()
//   }, [])

//   return (
//     <section
//       ref={sectionRef}
//       aria-labelledby="work-with-us-heading"
//       className="bg-[#F6F4EF]"
//     >
//       {/* ---------- Intro band ---------- */}
//       <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
//         <div ref={introRef} className="max-w-3xl">
//           <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#A8842F]">
//             Work With Us
//           </p>
//           <h2
//             id="work-with-us-heading"
//             className="mt-3 text-[30px] font-extrabold italic leading-[1.1] tracking-[-0.02em] text-[#0B1B33] sm:text-[38px] lg:text-[46px]"
//           >
//             Your asset, protected and performing.
//           </h2>
//           <p className="mt-4 text-[15px] leading-relaxed text-[#5F6B7A] sm:text-[16px] lg:text-[17px]">
//             For owners who expect their asset to be protected, not merely managed. One accountable
//             team, from concept to daily operation.
//           </p>
//         </div>
//       </div>

//       {/* ---------- Service cards grid ---------- */}
//       <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
//           {services.map((s, i) => (
//             <ServiceCard key={s.number} service={s} index={i} />
//           ))}
//         </div>
//       </div>

//       {/* ---------- Expertise list ---------- */}
//       <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
//         <div className="border-t-2 border-[#C6A560] pt-8 sm:pt-10">
//           <h3 className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#A8842F]">
//             Our Expertise
//           </h3>
//           <ul
//             ref={listRef}
//             className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3"
//           >
//             {expertise.map((item) => (
//               <li
//                 key={item}
//                 className="flex items-start gap-3 border-b border-[#0B1B33]/10 pb-3 text-[14px] leading-snug text-[#0B1B33] sm:text-[15px]"
//               >
//                 <span
//                   aria-hidden="true"
//                   className="mt-1.5 block h-1.5 w-1.5 flex-none rounded-full bg-[#C6A560]"
//                 />
//                 {item}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>

//       {/* ---------- Closing CTA ---------- */}
//       <div ref={ctaRef} className="bg-[#0B1B33]">
//         <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
//           <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
//                 One accountable team
//               </p>
//               <h3 className="mt-2 text-[22px] font-extrabold italic leading-tight text-[#F6F4EF] sm:text-[26px] lg:text-[30px]">
//                 From concept to daily operation.
//               </h3>
//             </div>
//             <NavLink
//               href="/contact-us"
//               className="inline-block w-full rounded-sm bg-[#C6A560] px-6 py-3 text-center text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33] sm:w-auto"
//             >
//               Start a conversation
//             </NavLink>
//           </div>
//         </div>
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

/* -------------------- The five services (shortened) -------------------- */
const services = [
  {
    number: '01',
    title: 'Management',
    text: 'We run your hotel under a management agreement — team, systems, standards and monthly reporting.',
    href: '/services/management',
  },
  {
    number: '02',
    title: 'Asset management',
    text: 'We protect and grow asset value: performance oversight, budgets, capital planning and clear reporting.',
    href: '/services/asset-management',
  },
  {
    number: '03',
    title: 'Consulting & pre-opening',
    text: 'Feasibility, concept, SOPs, recruitment and training — ready for opening day.',
    href: '/services/consulting',
  },
  {
    number: '04',
    title: 'Conversion & rebranding',
    text: 'An improvement plan and relaunch under your name or a Moonlit brand.',
    href: '/services/conversion',
  },
  {
    number: '05',
    title: 'Franchise',
    text: 'Operate under a Moonlit brand — our standards, training, distribution and audits.',
    href: '/services/franchise',
  },
]

/* -------------------- Expertise list (shortened) -------------------- */
const expertise = [
  'Hotel & Resort Management',
  'Franchise Development',
  'Asset Management',
  'Development & Feasibility',
  'Pre-opening Management',
  'Revenue & Commercial Strategy',
  'Sales & Marketing',
  'Food & Beverage Operations',
  'Financial Planning',
  'Standard Operating Procedures',
  'Quality & Brand Standards',
  'Staff Training & Leadership',
  'Rebranding & Repositioning',
  'Hospitality Consulting',
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* -------------------- Service card -------------------- */
function ServiceCard({ service, index }) {
  const cardRef = useRef(null)

  useLayoutEffect(() => {
    if (!cardRef.current) return
    if (prefersReducedMotion()) return

    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: index * 0.08,
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 88%',
          once: true,
        },
      }
    )
  }, [index])

  return (
    <NavLink
      href={service.href}
      ref={cardRef}
      className="group relative flex flex-col border-t-2 border-[#C6A560]/50 bg-[#0B1B33] p-6 transition-colors hover:border-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] sm:p-7 lg:p-8"
    >
      <span className="text-[13px] font-bold tracking-[0.2em] text-[#C6A560]">
        {service.number}
      </span>
      <h3 className="mt-3 text-[20px] font-bold leading-tight tracking-[-0.01em] text-[#F6F4EF] sm:text-[22px] lg:text-[24px]">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#F6F4EF]/70 sm:text-[15px]">
        {service.text}
      </p>
      {/* <span
        aria-hidden="true"
        className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.15em] text-[#F6F4EF] transition-colors group-hover:text-[#C6A560]"
      >
        Learn more
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
          <path d="M1 6h9M6 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </span> */}
    </NavLink>
  )
}

/* -------------------- Main section -------------------- */
export default function WorkWithUs() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const listRef = useRef(null)
  const ctaRef = useRef(null)

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(
          [introRef.current, listRef.current, ctaRef.current].filter(Boolean),
          { opacity: 1, y: 0 }
        )
        return
      }

      const trigger = { trigger: sectionRef.current, start: 'top 80%', once: true }

      if (introRef.current) {
        gsap.fromTo(
          introRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: trigger }
        )
      }

      if (listRef.current) {
        const items = listRef.current.querySelectorAll('li')
        if (items.length) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: 'power2.out',
              stagger: 0.05,
              scrollTrigger: { trigger: listRef.current, start: 'top 88%', once: true },
            }
          )
        }
      }

      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: 0.2,
            scrollTrigger: { trigger: ctaRef.current, start: 'top 92%', once: true },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="work-with-us-heading"
      className="bg-[#152A4D]"
    >
      {/* ---------- Intro band ---------- */}
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
        <div ref={introRef} className="max-w-3xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
            Work With Us
          </p>
          <h2
            id="work-with-us-heading"
            className="mt-3 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#F6F4EF] sm:text-[38px] lg:text-[46px]"
          >
            Your asset, protected and performing.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#F6F4EF]/75 sm:text-[16px] lg:text-[17px]">
            For owners who expect their asset protected, not merely managed. One accountable team,
            from concept to daily operation.
          </p>
        </div>
      </div>

      {/* ---------- Service cards grid ---------- */}
      <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((s, i) => (
            <ServiceCard key={s.number} service={s} index={i} />
          ))}
        </div>
      </div>

      {/* ---------- Expertise list ---------- */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="border-t-2 border-[#C6A560] pt-8 sm:pt-10">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
            Our Expertise
          </h3>
          <ul
            ref={listRef}
            className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {expertise.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-[#F6F4EF]/15 pb-3 text-[14px] leading-snug text-[#F6F4EF]/85 sm:text-[15px]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-1.5 w-1.5 flex-none rounded-full bg-[#C6A560]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- Closing CTA ---------- */}
      {/* <div ref={ctaRef} className="bg-[#0B1B33]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
                One accountable team
              </p>
              <h3 className="mt-2 text-[22px] font-extrabold leading-tight text-[#F6F4EF] sm:text-[26px] lg:text-[30px]">
                From concept to daily operation.
              </h3>
            </div>
            <NavLink
              href="/contact-us"
              className="inline-block w-full rounded-sm bg-[#C6A560] px-6 py-3 text-center text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33] sm:w-auto"
            >
              Start a conversation
            </NavLink>
          </div>
        </div>
      </div> */}
    </section>
  )
}