

// import { useState } from 'react'
// import { Link } from 'react-router-dom' // remove if not using react-router

// // Use router Link for internal nav; falls back to <a>
// const NavLink = ({ href, children, ...props }) => {
//   const isExternal = /^https?:\/\//.test(href) || href.startsWith('mailto:')
//   if (isExternal) {
//     return <a href={href} {...props}>{children}</a>
//   }
//   return <Link to={href} {...props}>{children}</Link>
// }

// export default function PageBanner({
//   crumbs = [],
//   title,
//   text,
//   image,
//   // NEW: layout options
//   size = 'md',              // 'sm' | 'md' | 'lg'
//   align = 'left',           // 'left' | 'center'
//   overlay = 'default',      // 'default' | 'light' | 'strong'
//   children,                 // optional CTA / extra content slot
// }) {
//   const [failed, setFailed] = useState(false)

//   // Height scales with size prop
//   const sizeClasses = {
//     sm: 'py-8 sm:py-10 lg:py-12',
//     md: 'py-10 sm:py-14 lg:py-20',
//     lg: 'py-14 sm:py-20 lg:py-28',
//   }[size]

//   // Overlay gradient variants
//   const overlayClasses = {
//     default: 'bg-gradient-to-r from-[#0B1B33]/90 via-[#0B1B33]/70 to-[#0B1B33]/30',
//     light:   'bg-gradient-to-r from-[#0B1B33]/70 via-[#0B1B33]/40 to-[#0B1B33]/10',
//     strong:  'bg-gradient-to-r from-[#0B1B33]/95 via-[#0B1B33]/85 to-[#0B1B33]/60',
//   }[overlay]

//   const alignClasses = align === 'center'
//     ? 'text-center items-center mx-auto'
//     : 'text-left'

//   return (
//     <section
//       aria-labelledby="page-title"
//       className="relative isolate overflow-hidden bg-[#0B1B33] text-[#F6F4EF]"
//     >
//       {/* Background: photo or gradient fallback */}
//       {image && !failed ? (
//         <>
//           <img
//             src={image}
//             alt=""
//             loading="eager"
//             decoding="async"
//             fetchpriority="high"
//             onError={() => setFailed(true)}
//             className="absolute inset-0 -z-10 h-full w-full object-cover"
//           />
//           <div aria-hidden="true" className={`absolute inset-0 -z-10 ${overlayClasses}`} />
//         </>
//       ) : (
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 -z-10"
//           style={{ background: 'linear-gradient(135deg, #152A4D 0%, #0B1B33 100%)' }}
//         >
//           <svg
//             viewBox="0 0 400 400"
//             className="absolute -right-24 top-1/2 h-[220%] w-auto -translate-y-1/2 opacity-20 sm:-right-10 sm:h-[200%] lg:right-10"
//             aria-hidden="true"
//           >
//             <circle cx="200" cy="200" r="190" fill="none" stroke="#C6A560" strokeWidth="1" />
//             <circle cx="200" cy="200" r="140" fill="none" stroke="#C6A560" strokeWidth=".8" />
//             <circle cx="200" cy="200" r="76" fill="#C6A560" fillOpacity=".5" />
//             <circle cx="228" cy="184" r="72" fill="#0B1B33" />
//           </svg>
//         </div>
//       )}

//       <div
//         className={`relative mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-8 ${sizeClasses} ${alignClasses}`}
//       >
//         {/* Breadcrumb */}
//         {crumbs.length > 0 && (
//           <nav aria-label="Breadcrumb" className={align === 'center' ? 'w-full' : ''}>
//             <ol
//               className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#F6F4EF]/75 sm:text-[14px] ${
//                 align === 'center' ? 'justify-center' : ''
//               }`}
//             >
//               {crumbs.map((c, i) => {
//                 const isLast = i === crumbs.length - 1
//                 return (
//                   <li key={c.href || c.name} className="flex items-center gap-2">
//                     {i > 0 && <span aria-hidden="true" className="text-[#C6A560]">/</span>}
//                     {c.href && !isLast ? (
//                       <NavLink
//                         href={c.href}
//                         className="underline-offset-4 transition-colors hover:text-[#C6A560] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33]"
//                       >
//                         {c.name}
//                       </NavLink>
//                     ) : (
//                       <span aria-current={isLast ? 'page' : undefined} className="text-[#F6F4EF]">
//                         {c.name}
//                       </span>
//                     )}
//                   </li>
//                 )
//               })}
//             </ol>
//           </nav>
//         )}

//         {/* Title — fluid clamp sizing scales cleanly from 320px → 1440px+ */}
//         <h1
//           id="page-title"
//           className="mt-4 font-bold leading-tight"
//           style={{ fontSize: 'clamp(1.75rem, 4.5vw + 0.5rem, 3.5rem)' }}
//         >
//           {title}
//         </h1>

//         {/* Gold accent rule */}
//         <div
//           aria-hidden="true"
//           className={`mt-4 h-0.5 w-14 bg-[#C6A560] ${align === 'center' ? 'mx-auto' : ''}`}
//         />

//         {text && (
//           <p
//             className={`mt-5 max-w-2xl text-[16px] leading-relaxed text-[#F6F4EF]/85 sm:text-[18px] ${
//               align === 'center' ? 'mx-auto' : ''
//             }`}
//           >
//             {text}
//           </p>
//         )}

//         {/* Optional slot for CTA buttons or extra content */}
//         {children && <div className="mt-6">{children}</div>}
//       </div>
//     </section>
//   )
// }


import { useState, useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router-dom' // remove if not using react-router
import gsap from 'gsap'

// Use router Link for internal nav; falls back to <a>
const NavLink = ({ href, children, ...props }) => {
  const isExternal = /^https?:\/\//.test(href) || href.startsWith('mailto:')
  if (isExternal) {
    return <a href={href} {...props}>{children}</a>
  }
  return <Link to={href} {...props}>{children}</Link>
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function PageBanner({
  crumbs = [],
  title,
  text,
  image,
  size = 'md',              // 'sm' | 'md' | 'lg'
  align = 'left',           // 'left' | 'center'
  overlay = 'default',      // 'default' | 'light' | 'strong'
  children,
}) {
  const [failed, setFailed] = useState(false)

  // Refs
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const crumbsRef = useRef(null)
  const titleRef = useRef(null)
  const ruleRef = useRef(null)
  const textRef = useRef(null)
  const slotRef = useRef(null)

  // Height scales with size prop
  const sizeClasses = {
    sm: 'py-8 sm:py-10 lg:py-12',
    md: 'py-10 sm:py-14 lg:py-20',
    lg: 'py-14 sm:py-20 lg:py-28',
  }[size]

  // Overlay gradient variants
  const overlayClasses = {
    default: 'bg-gradient-to-r from-[#0B1B33]/90 via-[#0B1B33]/70 to-[#0B1B33]/30',
    light:   'bg-gradient-to-r from-[#0B1B33]/70 via-[#0B1B33]/40 to-[#0B1B33]/10',
    strong:  'bg-gradient-to-r from-[#0B1B33]/95 via-[#0B1B33]/85 to-[#0B1B33]/60',
  }[overlay]

  const alignClasses = align === 'center' ? 'text-center items-center mx-auto' : 'text-left'

  // ---- Entrance animation on mount ----
  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(
          [bgRef.current, crumbsRef.current, titleRef.current, ruleRef.current, textRef.current, slotRef.current].filter(Boolean),
          { opacity: 1, y: 0, scale: 1, scaleX: 1 }
        )
        return
      }

      // Background: slow ambient zoom from 1.08 → 1 for a cinematic arrival
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 1.4, ease: 'power2.out' }
        )
      }

      // Content timeline — breadcrumb → title → rule → text → slot
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.05 })

      if (crumbsRef.current) {
        tl.fromTo(
          crumbsRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 }
        )
      }
      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.3'
        )
      }
      if (ruleRef.current) {
        tl.fromTo(
          ruleRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.5, ease: 'power2.out', transformOrigin: align === 'center' ? 'center' : 'left center' },
          '-=0.35'
        )
      }
      if (textRef.current) {
        tl.fromTo(
          textRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
      }
      if (slotRef.current) {
        tl.fromTo(
          slotRef.current,
          { opacity: 0, y: 16, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' },
          '-=0.25'
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [align])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="page-title"
      className="relative isolate overflow-hidden bg-[#0B1B33] text-[#F6F4EF]"
    >
      {/* Background: photo or gradient fallback */}
      <div ref={bgRef} className="absolute inset-0 -z-10 will-change-transform">
        {image && !failed ? (
          <>
            <img
              src={image}
              alt=""
              loading="eager"
              decoding="async"
              fetchpriority="high"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
            <div aria-hidden="true" className={`absolute inset-0 ${overlayClasses}`} />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, #152A4D 0%, #0B1B33 100%)' }}
          >
            <svg
              viewBox="0 0 400 400"
              className="absolute -right-24 top-1/2 h-[220%] w-auto -translate-y-1/2 opacity-20 sm:-right-10 sm:h-[200%] lg:right-10"
              aria-hidden="true"
            >
              <circle cx="200" cy="200" r="190" fill="none" stroke="#C6A560" strokeWidth="1" />
              <circle cx="200" cy="200" r="140" fill="none" stroke="#C6A560" strokeWidth=".8" />
              <circle cx="200" cy="200" r="76" fill="#C6A560" fillOpacity=".5" />
              <circle cx="228" cy="184" r="72" fill="#0B1B33" />
            </svg>
          </div>
        )}
      </div>

      <div
        className={`relative mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-8 ${sizeClasses} ${alignClasses}`}
      >
        {/* Breadcrumb */}
        {crumbs.length > 0 && (
          <nav
            ref={crumbsRef}
            aria-label="Breadcrumb"
            className={align === 'center' ? 'w-full' : ''}
          >
            <ol
              className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#F6F4EF]/75 sm:text-[14px] ${
                align === 'center' ? 'justify-center' : ''
              }`}
            >
              {crumbs.map((c, i) => {
                const isLast = i === crumbs.length - 1
                return (
                  <li key={c.href || c.name} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true" className="text-[#C6A560]">/</span>}
                    {c.href && !isLast ? (
                      <NavLink
                        href={c.href}
                        className="underline-offset-4 transition-colors hover:text-[#C6A560] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33]"
                      >
                        {c.name}
                      </NavLink>
                    ) : (
                      <span aria-current={isLast ? 'page' : undefined} className="text-[#F6F4EF]">
                        {c.name}
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>
          </nav>
        )}

        {/* Title — fluid clamp sizing scales cleanly from 320px → 1440px+ */}
        <h1
          ref={titleRef}
          id="page-title"
          className="mt-4 font-bold leading-tight"
          style={{ fontSize: 'clamp(1.75rem, 4.5vw + 0.5rem, 3.5rem)' }}
        >
          {title}
        </h1>

        {/* Gold accent rule */}
        <div
          ref={ruleRef}
          aria-hidden="true"
          className={`mt-4 h-0.5 w-14 bg-[#C6A560] ${align === 'center' ? 'mx-auto' : ''}`}
          style={{ transformOrigin: align === 'center' ? 'center' : 'left center' }}
        />

        {text && (
          <p
            ref={textRef}
            className={`mt-5 max-w-2xl text-[16px] leading-relaxed text-[#F6F4EF]/85 sm:text-[18px] ${
              align === 'center' ? 'mx-auto' : ''
            }`}
          >
            {text}
          </p>
        )}

        {/* Optional slot for CTA buttons or extra content */}
        {children && (
          <div ref={slotRef} className="mt-6">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}