import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

/* -------------------- Leadership team -------------------- */
const leaders = [
  {
    initials: 'RK',
    name: 'Roshan Khawas',
    role: 'President & CEO',
    bio: 'Award-winning hotel General Manager with over 25 years of progressive experience across 5-star hotels and resorts in Nepal, the UAE, Qatar, Kuwait, Bahrain and Saudi Arabia. Certified Hotel General Manager (CHGM) and Wyndham-certified GM, with a proven record in pre-opening, rebranding, revenue management and full P&L ownership.',
    highlights: [
      "Nepal's Best General Manager 2025 — Hotel Critics & Bloggers Association / Worldwidebestgm.com",
      "Nepal's Best General Manager – Hospitality 2018 — CMO Asia",
    ],
  },
  {
    initials: 'AP',
    name: 'Arun Kumar Puri',
    role: 'Vice President',
    bio: 'Experienced General Manager with 25+ years in the hospitality industry. Expert in food & beverage service, pre-opening, hotel management and menu development, with strong sales skills.',
    highlights: [],
  },
  {
    initials: 'MA',
    name: 'Madhukar Aran',
    role: 'Director',
    bio: 'Pre-opening kitchen set-up, menu development, food-cost control, staff training and food safety, with 20+ years in luxury hotel kitchens.',
    highlights: [],
  },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Leadership() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const cardRefs = useRef([])

  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set([introRef.current, ...cardRefs.current].filter(Boolean), {
          opacity: 1,
          y: 0,
        })
        return
      }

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
    <section id="leadership"
      ref={sectionRef}
      aria-labelledby="leadership-heading"
      className="bg-[#F6F4EF] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Intro ---------- */}
        <div ref={introRef} className="max-w-3xl">
          <p className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#A8842F]">
            Leadership
          </p>
          <h2
            id="leadership-heading"
            className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.01em] text-[#0B1B33] sm:text-[36px] lg:text-[44px]"
          >
            More Than 50 Years Of Combined Hotel Leadership
          </h2>
        </div>

        {/* ---------- Leadership cards ---------- */}
        <ul className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-1 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {leaders.map((leader, i) => (
            <li
              key={leader.name}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group flex flex-col border-t-2 border-[#C6A560]/40 bg-white p-6 shadow-[0_2px_14px_rgba(11,27,51,0.06)] transition-colors hover:border-[#C6A560] sm:p-7 lg:p-8"
            >
              {/* Initials badge */}
              <div
                aria-hidden="true"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0B1B33] text-[20px] font-bold tracking-[0.05em] text-[#C6A560] sm:h-20 sm:w-20 sm:text-[24px]"
              >
                {leader.initials}
              </div>

              <h3 className="mt-5 text-[20px] font-bold leading-snug text-[#0B1B33] sm:text-[22px]">
                {leader.name}
              </h3>
              <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.2em] text-[#A8842F]">
                {leader.role}
              </p>

              <div
                aria-hidden="true"
                className="my-4 h-px w-16 bg-[#5F6B7A]/30 transition-all duration-300 group-hover:w-24 group-hover:bg-[#C6A560]/60"
              />

              <p className="flex-1 text-[14px] leading-relaxed text-[#5F6B7A] sm:text-[15px]">
                {leader.bio}
              </p>

              {leader.highlights.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-[#0B1B33]/10 pt-4">
                  {leader.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-[13px] leading-snug text-[#0B1B33] sm:text-[14px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 block h-1.5 w-1.5 flex-none rounded-full bg-[#C6A560]"
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}