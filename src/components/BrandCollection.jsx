// import { useEffect, useRef, useState, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'

// gsap.registerPlugin(ScrollTrigger)

// const NavLink = ({ href, children, ...props }) => (
//   <a href={href} {...props}>{children}</a>
// )

// // Content comes from the Brand family factsheet. These are brand concepts, not confirmed hotels.
// const brands = [
//   {
//     name: 'Moonlit Grand', tagline: "The city's address",
//     text: 'A luxury city hotel for corporate guests, diplomats, weddings and conferences, in Kathmandu, Pokhara and Lalitpur.',
//     size: '120 to 300 rooms', color: '#6B1E2E', href: '/coming-soon',
//     image: '/images/MoonlitGrand.png', alt: 'A luxury city hotel',
//   },
//   {
//     name: 'Moonlit Sanctuary', tagline: 'Restore in the mountains',
//     text: 'A luxury resort and wellness retreat by the lakeside, in the hills or in the jungle, for couples and international guests.',
//     size: '30 to 120 rooms', color: '#2F5D50', href: '/coming-soon',
//     image: '/images/MoonlitSanctuary.png', alt: 'A mountain wellness resort',
//   },
//   {
//     name: 'Moonlit Select', tagline: 'Smart, comfortable, dependable',
//     text: 'An upscale business hotel for business travellers, government and NGOs, in the secondary cities of Nepal.',
//     size: '60 to 150 rooms', color: '#2A6496', href: '/coming-soon',
//     image: '/images/MoonlitSelect.png', alt: 'An upscale business hotel',
//   },
//   {
//     name: 'Moonlit Inn', tagline: 'Good rest on every road',
//     text: 'Midscale limited service for road travellers, families and trekkers, along highways, trailheads and transit towns.',
//     size: '30 to 80 rooms', color: '#B5541C', href: '/coming-soon',
//     image: '/images/MoonlitInn.png', alt: 'A roadside inn',
//   },
//   {
//     name: 'Moonlit Hearth', tagline: 'Stay inside the story',
//     text: 'Boutique heritage stays for culture seekers and independent travellers, in old towns and villages.',
//     size: '8 to 30 rooms', color: '#7B3F26', href: '/coming-soon',
//     image: '/images/MoonlitHearth.png', alt: 'A heritage boutique stay',
//   },
// ]

// const prefersReducedMotion = () =>
//   typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// /* Photo with a brand-coloured fallback */
// function BrandImage({ b }) {
//   const [failed, setFailed] = useState(false)
//   if (b.image && !failed) {
//     return (
//       <img
//         src={b.image}
//         alt={b.alt}
//         loading="lazy"
//         decoding="async"
//         onError={() => setFailed(true)}
//         className="h-full w-full object-contain"
//       />
//     )
//   }
//   return (
//     <div
//       role="img"
//       aria-label={`${b.name} image placeholder`}
//       className="relative h-full w-full overflow-hidden"
//       style={{ background: `linear-gradient(135deg, ${b.color} 0%, #0B1B33 130%)` }}
//     >
//       <svg
//         viewBox="0 0 400 400"
//         aria-hidden="true"
//         className="absolute -right-8 top-1/2 h-[130%] w-auto -translate-y-1/2 opacity-30"
//       >
//         <circle cx="200" cy="200" r="190" fill="none" stroke="#C6A560" strokeWidth="1.5" />
//         <circle cx="200" cy="200" r="120" fill="none" stroke="#C6A560" strokeWidth="1" />
//         <circle cx="200" cy="200" r="64" fill="#C6A560" fillOpacity=".55" />
//         <circle cx="226" cy="186" r="60" fill={b.color} />
//       </svg>
//       <span className="absolute inset-0 flex items-center justify-center font-serif text-2xl text-[#C6A560] sm:text-3xl">
//         MHR
//       </span>
//     </div>
//   )
// }

// // how many cards are visible: 1 on phones, 2 on tablets, 3 on laptops and larger
// const getPerView = () => {
//   if (typeof window === 'undefined') return 3
//   return window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1
// }

// function usePerView() {
//   const [v, setV] = useState(getPerView)
//   useEffect(() => {
//     const on = () => setV(getPerView())
//     on()
//     window.addEventListener('resize', on)
//     window.addEventListener('orientationchange', on)
//     return () => {
//       window.removeEventListener('resize', on)
//       window.removeEventListener('orientationchange', on)
//     }
//   }, [])
//   return v
// }

// export default function BrandCollections() {
//   const perView = usePerView()
//   const n = brands.length
//   const max = Math.max(0, n - perView)
//   const [index, setIndex] = useState(0)
//   const touchX = useRef(null)
//   const touchY = useRef(null)

//   // Refs for animations
//   const sectionRef = useRef(null)
//   const headingRef = useRef(null)
//   const trackRef = useRef(null)
//   const cardRefs = useRef([])

//   // ---- Entrance animation via ScrollTrigger (runs once when the section appears) ----
//   useLayoutEffect(() => {
//     if (!sectionRef.current) return
//     if (prefersReducedMotion()) return

//     const ctx = gsap.context(() => {
//       // Heading
//       if (headingRef.current) {
//         gsap.fromTo(
//           headingRef.current,
//           { opacity: 0, y: 30 },
//           {
//             opacity: 1,
//             y: 0,
//             duration: 0.8,
//             ease: 'power3.out',
//             scrollTrigger: {
//               trigger: headingRef.current,
//               start: 'top 85%',
//               once: true,
//             },
//           }
//         )
//       }

//       // Cards — stagger in with a slight scale for depth
//       const cards = cardRefs.current.filter(Boolean)
//       if (cards.length) {
//         gsap.fromTo(
//           cards,
//           { opacity: 0, y: 50, scale: 0.94 },
//           {
//             opacity: 1,
//             y: 0,
//             scale: 1,
//             duration: 0.9,
//             ease: 'power3.out',
//             stagger: 0.12,
//             scrollTrigger: {
//               trigger: trackRef.current,
//               start: 'top 85%',
//               once: true,
//             },
//           }
//         )
//       }
//     }, sectionRef)

//     return () => ctx.revert()
//   }, [])

//   // ---- GSAP smooth slide when index changes ----
//   useLayoutEffect(() => {
//     if (!trackRef.current) return
//     if (prefersReducedMotion()) {
//       gsap.set(trackRef.current, { xPercent: -(index * (100 / perView)) })
//       return
//     }
//     gsap.to(trackRef.current, {
//       xPercent: -(index * (100 / perView)),
//       duration: 0.7,
//       ease: 'power3.out',
//       overwrite: true,
//     })
//   }, [index, perView])

//   useEffect(() => { setIndex((i) => Math.min(i, max)) }, [max])

//   const go = (i) => setIndex(Math.min(Math.max(i, 0), max))

//   const arrow =
//     'absolute top-[30%] z-10 hidden h-11 w-9 items-center justify-center text-[#0B1B33] transition-colors hover:text-[#A8842F] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] disabled:opacity-25 disabled:hover:text-[#0B1B33] sm:flex sm:w-10'
//   const mobArrow =
//     'flex h-11 w-11 shrink-0 items-center justify-center text-[#0B1B33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] disabled:opacity-25 sm:hidden'

//   return (
//     <section
//       ref={sectionRef}
//       aria-labelledby="brands-title"
//       className="bg-[#F6F4EF] py-12 sm:py-16 lg:py-20"
//     >
//       <div className="px-4 sm:px-6 lg:px-12">
//         <h2
//           ref={headingRef}
//           id="brands-title"
//           className="text-center text-[26px] font-bold leading-tight text-[#0B1B33] sm:text-4xl"
//         >
//           Explore Our Brands
//         </h2>

//         <div
//           role="region"
//           aria-roledescription="carousel"
//           aria-label="Moonlit brands"
//           className="relative mt-8 sm:mt-12"
//           onKeyDown={(e) => {
//             if (e.key === 'ArrowLeft') go(index - 1)
//             if (e.key === 'ArrowRight') go(index + 1)
//           }}
//           onTouchStart={(e) => {
//             touchX.current = e.touches[0].clientX
//             touchY.current = e.touches[0].clientY
//           }}
//           onTouchEnd={(e) => {
//             if (touchX.current == null) return
//             const dx = e.changedTouches[0].clientX - touchX.current
//             const dy = e.changedTouches[0].clientY - (touchY.current ?? 0)
//             touchX.current = null
//             touchY.current = null
//             if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy))
//               go(index + (dx < 0 ? 1 : -1))
//           }}
//         >
//           <button
//             type="button"
//             aria-label="Previous brands"
//             disabled={index === 0}
//             onClick={() => go(index - 1)}
//             className={`${arrow} left-0`}
//           >
//             <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2">
//               <path d="M7 1 1.5 6 7 11z" fill="black" />
//             </svg>
//           </button>
//           <button
//             type="button"
//             aria-label="Next brands"
//             disabled={index >= max}
//             onClick={() => go(index + 1)}
//             className={`${arrow} right-0`}
//           >
//             <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2">
//               <path d="M1 1l5.5 5L1 11z" fill="black" />
//             </svg>
//           </button>

//           <div className="mx-0 touch-pan-y overflow-hidden sm:mx-11">
//             <ul
//               ref={trackRef}
//               className="flex will-change-transform"
//               style={{ transform: 'translateX(0)' }}
//             >
//               {brands.map((b, idx) => {
//                 const visible = idx >= index && idx < index + perView
//                 return (
//                   <li
//                     key={b.name}
//                     role="group"
//                     aria-roledescription="slide"
//                     aria-label={`${idx + 1} of ${n}`}
//                     aria-hidden={!visible}
//                     {...(visible ? {} : { inert: '' })}
//                     className="flex min-w-0 shrink-0 grow-0 px-1 min-[400px]:px-2 sm:px-3"
//                     style={{ flexBasis: `${100 / perView}%` }}
//                   >
//                     <article
//                       ref={(el) => (cardRefs.current[idx] = el)}
//                       className="flex w-full min-w-0 flex-col border border-[#5F6B7A]/30 bg-white"
//                     >
//                       <div className="aspect-[4/3] w-full overflow-hidden bg-black">
//                         <BrandImage b={b} />
//                       </div>
//                       <div className="flex flex-1 flex-col px-4 pb-5 pt-5 min-[400px]:px-5 min-[400px]:pb-6 min-[400px]:pt-6 sm:px-6">
//                         <h3 className="break-words text-[16px] font-bold uppercase leading-snug tracking-wide text-[#0B1B33] sm:text-[22px]">
//                           {b.name}
//                         </h3>
//                         <p className="mt-1 text-[14px] font-semibold text-[#A8842F]">{b.tagline}</p>
//                         <p className="mt-4 text-[15px] leading-[1.5] text-[#5F6B7A] min-[400px]:text-[16px]">
//                           {b.text}
//                         </p>
//                         <p className="mt-3 flex items-center gap-2 text-[13px] text-[#5F6B7A]">
//                           <svg
//                             viewBox="0 0 24 24"
//                             aria-hidden="true"
//                             className="h-4 w-4 shrink-0 text-[#C6A560]"
//                           >
//                             <path
//                               d="M12 2c.6 4.6 2.4 8.4 10 10-7.6 1.6-9.4 5.4-10 10-.6-4.6-2.4-8.4-10-10 7.6-1.6 9.4-5.4 10-10Z"
//                               fill="currentColor"
//                             />
//                           </svg>
//                           Concept size: {b.size}
//                         </p>
//                         <NavLink
//                           href={b.href}
//                           className="mt-auto block border-2 border-[#A8842F] px-3 py-3 text-center text-[14px] font-bold uppercase leading-snug tracking-wide text-[#0B1B33] transition-colors hover:bg-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2 min-[400px]:px-4 min-[400px]:text-[16px] [&]:mt-6"
//                         >
//                           Explore {b.name}
//                         </NavLink>
//                       </div>
//                     </article>
//                   </li>
//                 )
//               })}
//             </ul>
//           </div>
//         </div>

//         {/* arrows (phones only) + dots */}
//         <div className="mt-6 flex items-center justify-center" role="group" aria-label="Choose position">
//           <button
//             type="button"
//             aria-label="Previous brands"
//             disabled={index === 0}
//             onClick={() => go(index - 1)}
//             className={mobArrow}
//           >
//             <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2">
//               <path d="M7 1 1.5 6 7 11z" fill="black" />
//             </svg>
//           </button>
//           {Array.from({ length: max + 1 }).map((_, i) => (
//             <button
//               key={i}
//               type="button"
//               aria-label={`Show brands from ${i + 1}`}
//               aria-current={i === index}
//               onClick={() => go(i)}
//               className="group p-2.5 focus-visible:outline-none sm:p-2"
//             >
//               <span
//                 className={`block h-2 w-2 rounded-full transition-colors group-focus-visible:ring-2 group-focus-visible:ring-[#0B1B33] group-focus-visible:ring-offset-2 ${
//                   i === index ? 'bg-[#0B1B33]' : 'bg-[#5F6B7A]/50 group-hover:bg-[#5F6B7A]'
//                 }`}
//               />
//             </button>
//           ))}
//           <button
//             type="button"
//             aria-label="Next brands"
//             disabled={index >= max}
//             onClick={() => go(index + 1)}
//             className={mobArrow}
//           >
//             <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2">
//               <path d="M1 1l5.5 5L1 11z" fill="black" />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </section>
//   )
// }


import { useState } from 'react'

// Content comes from the Brand family factsheet. These are brand concepts, not confirmed hotels.
const groups = [
  {
    label: 'Luxury',
    // 1 column on phones, 2 on tablets and laptops
    grid: 'grid-cols-1 sm:grid-cols-2',
    brands: [
      {
        name: 'Moonlit Grand',
        kind: 'Luxury city hotel',
        tagline: "The city's address",
        text: 'Polished, full-service hospitality at the centre of the city, for corporate travellers, diplomats, weddings and conferences.',
        signature: 'The Moonlit Hour',
        color: '#6B1E2E',
        href: '/coming-soon',
        image: '/images/MoonlitGrand.png',
        alt: 'A luxury city hotel',
      },
      {
        name: 'Moonlit Sanctuary',
        kind: 'Luxury resort & wellness',
        tagline: 'Restore in the mountains',
        text: 'A low-rise resort where nature, wellness and Nepali craft slow you down, with the night sky left dark for stargazing.',
        signature: 'Moonlit Nights',
        color: '#2F5D50',
        href: '/coming-soon',
        image: '/images/MoonlitSanctuary.png',
        alt: 'A mountain wellness resort',
      },
    ],
  },
  {
    label: 'Upscale · Midscale · Boutique',
    // 1 column on phones, 2 on tablets, 3 on laptops
    grid: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    brands: [
      {
        name: 'Moonlit Select',
        kind: 'Upscale business hotel',
        tagline: 'Smart, comfortable, dependable',
        text: 'Business-hotel reliability in every Nepali city, without paying for what you will not use.',
        signature: 'Moonlit Morning',
        color: '#2A6496',
        href: '/coming-soon',
        image: '/images/MoonlitSelect.png',
        alt: 'An upscale business hotel',
      },
      {
        name: 'Moonlit Inn',
        kind: 'Midscale limited service',
        tagline: 'Good rest on every road',
        text: 'Clean, safe, friendly and affordable, and the same every time. For road travellers, families and trekkers.',
        signature: 'The Hot Cup',
        color: '#B5541C',
        href: '/coming-soon',
        image: '/images/MoonlitInn.png',
        alt: 'A roadside inn',
      },
      {
        name: 'Moonlit Hearth',
        kind: 'Boutique heritage stays',
        tagline: 'Stay inside the story',
        text: 'Small, authentic stays in restored heritage buildings and village homes, run by local people.',
        signature: 'The Hearth Welcome',
        color: '#7B3F26',
        href: '/coming-soon',
        image: '/images/MoonlitHearth.png',
        alt: 'A heritage boutique stay',
      },
    ],
  },
]

/* Brand-coloured header with MHR mark; swaps in the photo if one loads */

/* Brand-coloured header with MHR mark; swaps in the photo if one loads */
function BrandHeader({ b }) {
  const [failed, setFailed] = useState(false)
  const showImage = b.image && !failed

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] md:aspect-[16/8] lg:aspect-[16/7] xl:aspect-[16/6]"
      style={{
        background: `radial-gradient(circle at 80% 60%, rgba(255,255,255,.22) 0%, transparent 60%), linear-gradient(135deg, ${b.color} 0%, ${b.color} 100%)`,
      }}
    >
      {showImage ? (
        <img
          src={b.image}
          alt={b.alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span
          role="img"
          aria-label={`${b.name} image placeholder`}
          className="absolute inset-0 flex items-center justify-center font-serif text-4xl tracking-wide text-[#E3A82B] sm:text-5xl md:text-6xl"
        >
          MHR
        </span>
      )}

      <span className="absolute right-3 top-3 border border-white/15 bg-[#0B1B33]/85 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#E8E2D2] sm:text-[10px]">
        Coming soon
      </span>
    </div>
  )
}

function BrandCard({ b }) {
  return (
    <li className="flex">
      <a
        href={b.href}
        aria-label={`${b.name}, coming soon`}
        className="group flex w-full flex-col overflow-hidden border border-white/10 bg-[#12254A] transition-colors hover:border-[#C6A560]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]"
      >
        <BrandHeader b={b} />

        <div className="flex flex-1 flex-col px-5 pb-5 pt-5 sm:px-6 sm:pt-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#8FA3C2] sm:text-[11px]">
            {b.kind}
          </p>
          <h3 className="mt-2 font-serif text-xl font-semibold leading-tight text-white sm:text-2xl">
            {b.name}
          </h3>
          <p className="mt-3 font-serif text-sm text-[#C6A560]">{b.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#9DB4D6] sm:text-[15px]">{b.text}</p>
          <p className="mt-auto pt-4 text-[11px] tracking-wide text-[#8FA3C2]">
            Signature: {b.signature}
          </p>
        </div>
      </a>
    </li>
  )
}

export default function BrandCollections() {
  return (
    <section
      aria-labelledby="brands-title"
      className="bg-[#08142B] px-4 py-12 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Intro */}
        <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6A560] sm:text-[11px]">
          <span aria-hidden="true">+</span> Our brands
        </p>
        <h2
          id="brands-title"
          className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl"
        >
          Five brands, one family.
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#9DB4D6] sm:text-base">
          Every Moonlit brand carries the same promise and the same MHR mark. Each has its own
          character and its own guest. Hotel details are added as each property is confirmed.
        </p>

        {/* Groups */}
        <div className="mt-10 space-y-10 sm:mt-12 lg:space-y-12">
          {groups.map((g) => (
            <div key={g.label}>
              <div className="flex items-center gap-4">
                <h3 className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8FA3C2] sm:text-[11px]">
                  {g.label}
                </h3>
                <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
              </div>

              <ul className={`mt-4 grid gap-4 sm:gap-5 lg:gap-6 ${g.grid}`}>
                {g.brands.map((b) => (
                  <BrandCard key={b.name} b={b} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}