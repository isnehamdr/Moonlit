import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* -------------------- Sustainability commitments -------------------- */
const commitments = [
  {
    number: '01',
    title: 'Less plastic',
    text: 'Phasing out single-use plastics.',
  },
  {
    number: '02',
    title: 'Measure',
    text: 'Energy and water read daily.',
  },
  {
    number: '03',
    title: 'Cleaner heat',
    text: 'Solar water heating where feasible.',
  },
  {
    number: '04',
    title: 'Sorted waste',
    text: 'Four streams; organics composted.',
  },
  {
    number: '05',
    title: 'Buy local',
    text: 'A target of at least 40% of F&B spend.',
  },
  {
    number: '06',
    title: 'Fair work',
    text: 'Fair pay and open service-charge sharing.',
  },
  {
    number: '07',
    title: 'Community',
    text: 'A yearly plan, built with the community.',
  },
  {
    number: '08',
    title: 'Respect',
    text: 'No wildlife products; no activity that puts children at risk.',
  },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Sustainability() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const gridRef = useRef(null)
  const itemRefs = useRef([])

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Reduced motion — show everything
      if (prefersReducedMotion()) {
        gsap.set([introRef.current, ...itemRefs.current].filter(Boolean), {
          opacity: 1,
          y: 0,
        })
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

      // Commitment cards stagger
      const items = itemRefs.current.filter(Boolean)
      if (items.length) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.07,
            delay: 0.15,
            scrollTrigger: { trigger: gridRef.current, start: 'top 88%', once: true },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="sustainability-heading"
      className="bg-[#152A4D] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Intro ---------- */}
        <div ref={introRef} className="max-w-3xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
            Sustainability &amp; Community
          </p>
          <h2
            id="sustainability-heading"
            className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.01em] text-[#F6F4EF] sm:text-[36px] lg:text-[44px]"
          >
            Look after the land.
          </h2>
        </div>

        {/* ---------- Commitment cards ---------- */}
        <ul
          ref={gridRef}
          className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-6"
        >
          {commitments.map((item, i) => (
            <li
              key={item.number}
              ref={(el) => (itemRefs.current[i] = el)}
              className="group relative flex flex-col border-t-2 border-[#C6A560]/50 bg-[#0B1B33] p-6 transition-colors hover:border-[#C6A560] sm:p-7"
            >
              <span className="text-[13px] font-bold tracking-[0.2em] text-[#C6A560]">
                {item.number}
              </span>
              <h3 className="mt-3 text-[18px] font-bold leading-tight text-[#F6F4EF] sm:text-[20px]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#F6F4EF]/70 sm:text-[15px]">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}