import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

/* -------------------- Insight articles -------------------- */
const insights = [
  {
    number: '01',
    title: 'Five costs owners miss before opening',
    text: 'Pre-opening payroll, opening stock and operating supplies, systems and licences, marketing before the first booking, and working capital for the slow first months. Plan them early and the opening budget holds.',
  },
  {
    number: '02',
    title: 'Why we inspect every room twice',
    text: 'A guest remembers the room. Our 60-point check covers bed, bath, fittings, amenities and safety, and supervisors inspect a share of rooms every day. Small failures caught early stay small.',
  },
  {
    number: '03',
    title: 'Local soul is a business strategy',
    text: 'Local food, craft and people give a hotel something no chain can copy, and they keep money in the community. Done with discipline, it lifts guest scores and margins together.',
  },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Insights() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const cardRefs = useRef([])

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Reduced motion — show everything
      if (prefersReducedMotion()) {
        gsap.set([introRef.current, ...cardRefs.current].filter(Boolean), {
          opacity: 1,
          y: 0,
        })
        return
      }

      // Intro
      if (introRef.current) {
        gsap.fromTo(
          introRef.current,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
          }
        )
      }

      // Cards stagger
      const cards = cardRefs.current.filter(Boolean)
      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.12,
            delay: 0.15,
            scrollTrigger: { trigger: cards[0], start: 'top 88%', once: true },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="insights-heading"
      className="bg-[#F6F4EF] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Intro ---------- */}
        <div ref={introRef} className="max-w-3xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#A8842F]">
            Insights
          </p>
          <h2
            id="insights-heading"
            className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.01em] text-[#0B1B33] sm:text-[36px] lg:text-[44px]"
          >
            Perspectives for owners.
          </h2>
        </div>

        {/* ---------- Insight cards ---------- */}
        <ul className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-1 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {insights.map((item, i) => (
            <li
              key={item.number}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group flex flex-col border-t-2 border-[#C6A560]/40 bg-white p-6 shadow-[0_2px_14px_rgba(11,27,51,0.06)] transition-colors hover:border-[#C6A560] sm:p-7 lg:p-8"
            >
              <span className="text-[13px] font-bold tracking-[0.2em] text-[#A8842F]">
                {item.number}
              </span>
              <h3 className="mt-3 text-[20px] font-bold leading-snug text-[#0B1B33] sm:text-[22px]">
                {item.title}
              </h3>

              <div
                aria-hidden="true"
                className="my-4 h-px w-16 bg-[#5F6B7A]/30 transition-all duration-300 group-hover:w-24 group-hover:bg-[#C6A560]/60"
              />

              <p className="flex-1 text-[14px] leading-relaxed text-[#5F6B7A] sm:text-[15px]">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}