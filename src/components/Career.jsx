import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

/* -------------------- Academy programmes -------------------- */
const programmes = [
  'Welcome',
  'Foundations',
  'Supervisors',
  'Leaders',
  'GM Track',
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function CareersAcademy() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const programmesRef = useRef(null)
  const chipRefs = useRef([])
  const ctaRef = useRef(null)

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Reduced motion — show everything
      if (prefersReducedMotion()) {
        gsap.set(
          [introRef.current, programmesRef.current, ctaRef.current, ...chipRefs.current].filter(Boolean),
          { opacity: 1, y: 0, scale: 1 }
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

      // Programme chips stagger
      const chips = chipRefs.current.filter(Boolean)
      if (chips.length) {
        gsap.fromTo(
          chips,
          { opacity: 0, y: 16, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: 'back.out(1.8)',
            stagger: 0.07,
            delay: 0.2,
            scrollTrigger: { trigger: programmesRef.current, start: 'top 88%', once: true },
          }
        )
      }

      // CTA
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            delay: 0.35,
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
      aria-labelledby="careers-heading"
      className="bg-[#152A4D] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Intro + CTA (button on the right) ---------- */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div ref={introRef} className="max-w-3xl lg:flex-1">
            <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
              Careers &amp; Academy
            </p>
            <h2
              id="careers-heading"
              className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.01em] text-[#F6F4EF] sm:text-[36px] lg:text-[44px]"
            >
              A career, not a job.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#F6F4EF]/75 sm:text-[16px] lg:text-[17px]">
              Join a Nepali hotel company that trains people, promotes from within and gives
              hospitality professionals a world-class career without leaving home.
            </p>
          </div>

          <div ref={ctaRef} className="lg:flex-none lg:pb-1">
            <NavLink
              href="/contact-us"
              className="inline-block w-full rounded-sm bg-[#C6A560] px-6 py-3 text-center text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#152A4D] sm:w-auto"
            >
              Send us your CV
            </NavLink>
          </div>
        </div>

        {/* ---------- Academy programmes ---------- */}
        <div ref={programmesRef} className="mt-10 sm:mt-12">
          <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#C6A560]">
            The Moonlit Academy
          </p>
          <ul className="mt-5 flex flex-wrap gap-3 sm:gap-4">
            {programmes.map((p, i) => (
              <li
                key={p}
                ref={(el) => (chipRefs.current[i] = el)}
                className="border border-[#C6A560]/40 bg-[#0B1B33] px-5 py-3 text-[14px] font-bold text-[#F6F4EF] transition-colors hover:border-[#C6A560] hover:text-[#C6A560] sm:px-6 sm:py-3.5 sm:text-[15px]"
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}