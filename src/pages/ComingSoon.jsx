import { useState, useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

const LOGO = '/images/logo.png'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* -------------------- Brand lookup -------------------- */
/* If you pass `brandName` as a prop, the page titles itself around that brand.
   Otherwise it falls back to the generic Moonlit Sanctuary announcement. */
const brandMap = {
  'Moonlit Sanctuary': { tagline: 'Restore in the mountains', color: '#2F5D50' },
  'Moonlit Grand': { tagline: "The city's address", color: '#6B1E2E' },
  'Moonlit Select': { tagline: 'Smart, comfortable, dependable', color: '#2A6496' },
  'Moonlit Inn': { tagline: 'Good rest on every road', color: '#B5541C' },
  'Moonlit Hearth': { tagline: 'Stay inside the story', color: '#7B3F26' },
}

export default function ComingSoon({ brandName = 'Moonlit Sanctuary' }) {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)
  const logoRef = useRef(null)
  const brandRef = useRef(null)
  const titleRef = useRef(null)
  const textRef = useRef(null)
  const formRef = useRef(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const brand = brandMap[brandName] || brandMap['Moonlit Sanctuary']

  /* -------------------- GSAP entrance -------------------- */
  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(
          [cardRef.current, logoRef.current, brandRef.current, titleRef.current, textRef.current, formRef.current].filter(Boolean),
          { opacity: 1, y: 0, scale: 1 }
        )
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      if (cardRef.current) {
        tl.fromTo(cardRef.current, { opacity: 0, y: 40, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.8 })
      }
      if (logoRef.current) {
        tl.fromTo(logoRef.current, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.5')
      }
      if (brandRef.current) {
        tl.fromTo(brandRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      }
      if (titleRef.current) {
        tl.fromTo(titleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
      }
      if (textRef.current) {
        tl.fromTo(textRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      }
      if (formRef.current) {
        tl.fromTo(formRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  /* -------------------- Email submit -------------------- */
  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="coming-soon-heading"
      className="relative flex min-h-[calc(100svh-60px)] items-center justify-center overflow-hidden bg-[#0B1B33] py-16 sm:min-h-[calc(100svh-78px)] sm:py-20 lg:py-24"
    >
      {/* Decorative background rings (matches your menu fallback art) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="absolute -right-32 top-1/2 h-[140%] w-auto -translate-y-1/2 opacity-[0.06]">
          <circle cx="300" cy="300" r="290" fill="none" stroke="#C6A560" strokeWidth="1.2" />
          <circle cx="300" cy="300" r="200" fill="none" stroke="#C6A560" strokeWidth="1" />
          <circle cx="300" cy="300" r="120" fill="none" stroke="#C6A560" strokeWidth="0.8" />
        </svg>
        <svg viewBox="0 0 600 600" className="absolute -left-40 top-1/3 h-[110%] w-auto -translate-y-1/2 opacity-[0.04]">
          <circle cx="300" cy="300" r="280" fill="none" stroke="#F6F4EF" strokeWidth="1" />
          <circle cx="300" cy="300" r="180" fill="none" stroke="#F6F4EF" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Card */}
      <div
        ref={cardRef}
        className="relative z-10 mx-4 w-[calc(100%-2rem)] max-w-xl border-t-4 border-[#C6A560] bg-[#F6F4EF] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.4)] sm:mx-6 sm:w-[calc(100%-3rem)] sm:p-10 lg:p-12"
      >
        {/* Logo */}
        <div ref={logoRef} className="flex justify-center">
          <NavLink href="/" aria-label="Moonlit Hotels & Resorts home" className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33]">
            <img src={LOGO} alt="Moonlit Hotels & Resorts" className="h-12 w-auto sm:h-14" />
          </NavLink>
        </div>

        {/* Brand name + tagline */}
        <div ref={brandRef} className="mt-8 text-center">
          <h2 className="text-[20px] font-bold text-[#0B1B33] sm:text-[24px]">
            Moonlit Hotels &amp; Resorts
          </h2>
          <p
            className="mt-1 text-[13px] font-bold uppercase tracking-[0.25em]"
            style={{ color: brand.color }}
          >
            {brandName}
          </p>
          <p className="mt-1 text-[13px] text-[#5F6B7A]">{brand.tagline}</p>
        </div>

        {/* Divider */}
        <div aria-hidden="true" className="mx-auto my-6 h-px w-16 bg-[#C6A560]/60" />

        {/* Coming Soon badge */}
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#C6A560] bg-[#C6A560]/10 px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A8842F]">
            Coming Soon
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={titleRef}
          id="coming-soon-heading"
          className="mt-5 text-center text-[26px] font-bold leading-tight tracking-[-0.01em] text-[#0B1B33] sm:text-[34px]"
        >
        Moonlit Brands are coming soon.
        </h1>

        {/* Paragraph */}
        <p
          ref={textRef}
          className="mx-auto mt-4 max-w-md text-center text-[14px] leading-relaxed text-[#5F6B7A] sm:text-[15px]"
        >
          We are preparing every Moonlit brand and will announce hotels as they are confirmed.
        </p>

        {/* Email form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mx-auto mt-8 max-w-md"
          noValidate
        >
          {submitted ? (
            <div
              role="status"
              className="rounded-sm border border-[#C6A560]/60 bg-[#C6A560]/10 px-5 py-4 text-center text-[14px] font-semibold text-[#0B1B33]"
            >
              Thank you. We&rsquo;ll email you when {brandName} is ready.
            </div>
          ) : (
            <>
              <label htmlFor="notify-email" className="sr-only">
                Email address
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="notify-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError('') }}
                  placeholder="Your email address"
                  aria-invalid={error ? 'true' : 'false'}
                  aria-describedby={error ? 'email-error' : undefined}
                  className="h-12 w-full min-w-0 flex-1 rounded-sm border border-[#5F6B7A]/40 bg-white px-4 text-[15px] text-[#0B1B33] placeholder:text-[#5F6B7A]/70 focus:border-[#0B1B33] focus:outline-none focus:ring-2 focus:ring-[#0B1B33] sm:min-w-[180px]"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 rounded-sm bg-[#C6A560] px-6 text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF]"
                >
                  Notify me
                </button>
              </div>
              {error && (
                <p id="email-error" role="alert" className="mt-2 text-[13px] text-[#8B1E2E]">
                  {error}
                </p>
              )}
            </>
          )}
        </form>

        {/* Back to brands link */}
        <div className="mt-8 text-center">
          <NavLink
            href="/brands"
            className="text-[13px] font-semibold uppercase tracking-wide text-[#0B1B33] underline-offset-4 hover:text-[#A8842F] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33]"
          >
            ← Back to all brands
          </NavLink>
        </div>
      </div>
    </section>
  )
}
