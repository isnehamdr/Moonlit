import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* -------------------- The three phases -------------------- */
const phases = [
  {
    number: '01',
    title: 'Planning & Development',
    text: 'Site evaluation and concept, feasibility and project planning, architecture and interior design coordination.',
  },
  {
    number: '02',
    title: 'Pre-Opening & Positioning',
    text: 'Brand alignment and quality assurance; budgets, timelines, SOPs, systems, hiring, training and positioning.',
  },
  {
    number: '03',
    title: 'Full-Scale Operations',
    text: 'Comprehensive management; sales, marketing and revenue optimisation; advanced F&B; wellness integration.',
  },
]

/* -------------------- The four pillars -------------------- */
const pillars = [
  {
    label: 'Foundation',
    text: 'SOPs and systems',
  },
  {
    label: 'People',
    text: 'Training and hiring the right people',
  },
  {
    label: 'Finance',
    text: 'Cost control, vendors, P&L mastery',
  },
  {
    label: 'Growth',
    text: 'Data-driven revenue and distribution',
  },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function OurMethod() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const phaseRefs = useRef([])
  const pillarsRef = useRef(null)
  const pillarRefs = useRef([])

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Reduced motion — show everything
      if (prefersReducedMotion()) {
        gsap.set(
          [
            introRef.current,
            pillarsRef.current,
            ...phaseRefs.current,
            ...pillarRefs.current,
          ].filter(Boolean),
          { opacity: 1, y: 0 }
        )
        return
      }

      // Intro
      if (introRef.current) {
        gsap.fromTo(
          introRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
          }
        )
      }

      // Phases stagger
      const phasesEls = phaseRefs.current.filter(Boolean)
      if (phasesEls.length) {
        gsap.fromTo(
          phasesEls,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.12,
            delay: 0.15,
            scrollTrigger: { trigger: phasesEls[0], start: 'top 88%', once: true },
          }
        )
      }

      // Pillars band
      if (pillarsRef.current) {
        gsap.fromTo(
          pillarsRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: pillarsRef.current, start: 'top 88%', once: true },
          }
        )
      }

      // Pillar cells stagger
      const pillarEls = pillarRefs.current.filter(Boolean)
      if (pillarEls.length) {
        gsap.fromTo(
          pillarEls,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            stagger: 0.08,
            delay: 0.15,
            scrollTrigger: { trigger: pillarsRef.current, start: 'top 85%', once: true },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="method-heading"
      className="bg-[#152A4D] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Intro ---------- */}
        <div ref={introRef} className="max-w-3xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
            Our Method
          </p>
          <h2
            id="method-heading"
            className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.01em] text-[#F6F4EF] sm:text-[36px] lg:text-[44px]"
          >
            One team, from first sketch to sustained performance.
          </h2>
        </div>

        {/* ---------- Three phases ---------- */}
        <ol className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-1 lg:grid-cols-3 lg:gap-6">
          {phases.map((p, i) => (
            <li
              key={p.number}
              ref={(el) => (phaseRefs.current[i] = el)}
              className="group relative flex flex-col border-t-2 border-[#C6A560]/50 bg-[#0B1B33] p-6 transition-colors hover:border-[#C6A560] sm:p-7 lg:p-8"
            >
              <span className="text-[13px] font-bold tracking-[0.2em] text-[#C6A560]">
                {p.number}
              </span>
              <h3 className="mt-3 text-[20px] font-bold leading-tight text-[#F6F4EF] sm:text-[22px] lg:text-[24px]">
                {p.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#F6F4EF]/70 sm:text-[15px]">
                {p.text}
              </p>
            </li>
          ))}
        </ol>

        {/* ---------- Four pillars ---------- */}
        <div
          ref={pillarsRef}
          className="mt-14 border-t-2 border-[#C6A560] pt-8 sm:mt-16 sm:pt-10 lg:mt-20"
        >
          <h3 className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
            What we build on
          </h3>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {pillars.map((pillar, i) => (
              <li
                key={pillar.label}
                ref={(el) => (pillarRefs.current[i] = el)}
                className="border-l-2 border-[#C6A560]/50 bg-[#0B1B33]/60 p-5 sm:p-6"
              >
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#C6A560]">
                  {pillar.label}
                </p>
                <p className="mt-2 text-[15px] leading-snug text-[#F6F4EF]/85 sm:text-[16px]">
                  {pillar.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}