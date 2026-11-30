import { useState } from 'react'
import { Link } from 'react-router-dom'

/*
  CAREERS PAGE  (route: /careers)
  The navbar and footer come from the layout in App.jsx, so they are not repeated here.

  1. Header (Midnight Navy)
  2. Why join us (Himalayan White)
  3. Where you could work: the five brands (Royal Navy)
  4. Open positions and the talent list form (Himalayan White)      id: openings, apply
  Content comes from the Corporate factsheet and the client's website. No jobs, salaries or benefits are
  mentioned because none were provided. Add jobs to the `jobs` list below and they appear on the page.

  The form opens the visitor's email app with the message ready to send. Replace `EMAIL` with the HR
  address, or replace the code in `send()` to post to a server.

  Header photo (optional): public/images/careers-hero.jpg

  Client colours, written as hex codes:
    Midnight Navy #0B1B33 · Royal Navy #152A4D · Moonlit Gold #C6A560 · Burnished Gold #A8842F
    Himalayan White #F6F4EF · Slate Stone #5F6B7A
    Brands: Grand #6B1E2E · Sanctuary #2F5D50 · Select #2A6496 · Inn #B5541C · Hearth #7B3F26
*/

/* Link used on this page. Pages inside the site use React Router; mailto:, https:// and #section links stay normal links. */
const NavLink = ({ href, children, ...props }) => {
  const plain = !href || href.startsWith('#') || /^(https?:|mailto:|tel:|\/\/)/.test(href)
  return plain
    ? <a href={href} {...props}>{children}</a>
    : <Link to={href} {...props}>{children}</Link>
}

const HERO_IMAGE = '/images/career.jpg'
const EMAIL = 'marketing@moonlithotels.com' // replace with the HR address when there is one

/* ------------------------------- content ------------------------------- */
// Add open roles here. Example:
// { title: 'Front Office Manager', brand: 'Moonlit Sanctuary', location: 'Pokhara', type: 'Full time' }
const jobs = []

const why = [
  { title: 'Train with the Moonlit Academy', text: 'Every team is trained through the Moonlit Academy, from written SOPs to leadership development.',
    icon: <path d="M3 9l9-5 9 5-9 5-9-5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5" /> },
  { title: 'Global standards, local soul', text: 'International best practice, applied with a real understanding of Nepal and its people.',
    icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></> },
  { title: 'Led by experience', text: 'Founded by award-winning hospitality professionals with more than 50 years of combined leadership.',
    icon: <path d="M5 20V10M12 20V4M19 20v-7M3 20h18" /> },
  { title: 'Five brands, one family', text: 'From luxury city hotels to village heritage stays, each brand has its own character and its own guest.',
    icon: <path d="M3 21V11h6v10M9 21V5h6v16M15 21v-8h6v8" /> },
]

const brands = [
  { name: 'Moonlit Grand', color: '#6B1E2E', text: 'Polished, full-service hospitality at the centre of the city.' },
  { name: 'Moonlit Sanctuary', color: '#2F5D50', text: 'A low-rise resort where nature, wellness and Nepali craft slow you down.' },
  { name: 'Moonlit Select', color: '#2A6496', text: 'Business-hotel reliability in every Nepali city.' },
  { name: 'Moonlit Inn', color: '#B5541C', text: 'Clean, safe, friendly and affordable, and the same every time.' },
  { name: 'Moonlit Hearth', color: '#7B3F26', text: 'Small, authentic stays in restored heritage buildings and village homes, run by local people.' },
]

const areas = ['Hotel operations', 'Food & beverage', 'Sales & marketing', 'Revenue management', 'Finance & cost control', 'Quality & brand standards', 'Training & leadership development', 'Other']
const brandOptions = ['No preference', 'Moonlit Grand', 'Moonlit Sanctuary', 'Moonlit Select', 'Moonlit Inn', 'Moonlit Hearth']

/* ------------------------------- form ------------------------------- */
const input = 'w-full rounded-sm border border-[#5F6B7A]/50 bg-white px-3.5 py-3 text-[15px] text-[#0B1B33] placeholder:text-[#5F6B7A]/70 focus:border-[#0B1B33] focus:outline-none focus:ring-2 focus:ring-[#0B1B33]'

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-semibold text-[#0B1B33]">
        {label}{required && <span aria-hidden="true" className="text-[#A8842F]"> *</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] font-medium text-[#8A1F1F]">{error}</p>}
    </div>
  )
}

function TalentForm() {
  const [v, setV] = useState({ name: '', email: '', phone: '', city: '', area: '', brand: 'No preference', link: '', message: '', consent: false })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value })

  const validate = () => {
    const er = {}
    if (!v.name.trim()) er.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) er.email = 'Please enter a valid email address.'
    if (!v.area) er.area = 'Please choose an area.'
    if (!v.consent) er.consent = 'Please tick the box so we may keep your details.'
    return er
  }

  // Opens the visitor's email app with the application written out. Replace with a server call if you have one.
  const send = () => {
    const body = [
      `Name: ${v.name}`, `Email: ${v.email}`, `Phone: ${v.phone || '-'}`, `City: ${v.city || '-'}`,
      `Area of interest: ${v.area}`, `Preferred brand: ${v.brand}`, `CV or profile link: ${v.link || '-'}`, '', v.message,
      '', '(Please attach your CV to this email.)',
    ].join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Career enquiry: ${v.area}`)}&body=${encodeURIComponent(body)}`
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) { document.getElementById(Object.keys(er)[0])?.focus(); return }
    send()
    setSent(true)
  }

  if (sent) {
    return (
      <div role="status" className="border-t-4 border-[#C6A560] bg-white p-6 sm:p-8">
        <h3 className="text-[22px] font-bold text-[#0B1B33]">Thank you, {v.name.split(' ')[0]}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-[#5F6B7A]">
          Your email app should have opened with your details ready to send. Please attach your CV before you send it. If it did not open, write to{' '}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-[#152A4D] underline underline-offset-2 hover:text-[#A8842F]">{EMAIL}</a>.
        </p>
        <button type="button" onClick={() => setSent(false)}
          className="mt-6 border-2 border-[#A8842F] px-6 py-3 text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF]">
          Edit my details
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="border-t-4 border-[#C6A560] bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" required error={errors.name}>
          <input id="name" type="text" autoComplete="name" value={v.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={input} />
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          <input id="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={input} />
        </Field>
        <Field id="phone" label="Phone"><input id="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} className={input} /></Field>
        <Field id="city" label="City"><input id="city" type="text" autoComplete="address-level2" value={v.city} onChange={set('city')} className={input} /></Field>
        <Field id="area" label="Area of interest" required error={errors.area}>
          <select id="area" value={v.area} onChange={set('area')} aria-invalid={!!errors.area} aria-describedby={errors.area ? 'area-error' : undefined} className={input}>
            <option value="">Choose one</option>
            {areas.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </Field>
        <Field id="brand" label="Preferred brand">
          <select id="brand" value={v.brand} onChange={set('brand')} className={input}>{brandOptions.map((b) => <option key={b} value={b}>{b}</option>)}</select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="link" label="Link to your CV or profile"><input id="link" type="url" placeholder="https://" value={v.link} onChange={set('link')} className={input} /></Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="message" label="Tell us about yourself"><textarea id="message" rows="4" value={v.message} onChange={set('message')} className={input} /></Field>
        </div>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-[14px] leading-snug text-[#0B1B33]">
          <input id="consent" type="checkbox" checked={v.consent} onChange={(e) => setV({ ...v, consent: e.target.checked })}
            aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#0B1B33]" />
          <span>I agree that Moonlit Hotels &amp; Resorts may keep my details to contact me about roles. <span aria-hidden="true" className="text-[#A8842F]">*</span></span>
        </label>
        {errors.consent && <p id="consent-error" role="alert" className="mt-1.5 text-[13px] font-medium text-[#8A1F1F]">{errors.consent}</p>}
      </div>

      <button type="submit"
        className="mt-6 w-full bg-[#C6A560] px-10 py-3.5 text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2 sm:w-auto">
        Join the talent list
      </button>
      <p className="mt-4 text-[13px] text-[#5F6B7A]">Fields marked * are required.</p>
    </form>
  )
}

/* ------------------------------- the page ------------------------------- */
export default function CareersPage() {
  const [heroFailed, setHeroFailed] = useState(false)

  return (
    <main>
      {/* 1. header */}
      <section aria-labelledby="careers-title" className="relative isolate overflow-hidden bg-[#0B1B33] text-[#F6F4EF]">
        {HERO_IMAGE && !heroFailed ? (
          <>
            <img src={HERO_IMAGE} alt="" loading="eager" decoding="async" onError={() => setHeroFailed(true)} className="absolute inset-0 -z-10 h-full w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1B33]/90 via-[#0B1B33]/70 to-[#0B1B33]/30" />
          </>
        ) : (
          <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #152A4D 0%, #0B1B33 100%)' }}>
            <svg viewBox="0 0 400 400" className="absolute -right-24 top-1/2 h-[220%] w-auto -translate-y-1/2 opacity-20 sm:-right-10 sm:h-[200%] lg:right-10">
              <circle cx="200" cy="200" r="190" fill="none" stroke="#C6A560" strokeWidth="1" />
              <circle cx="200" cy="200" r="140" fill="none" stroke="#C6A560" strokeWidth=".8" />
              <circle cx="200" cy="200" r="76" fill="#C6A560" fillOpacity=".5" />
              <circle cx="228" cy="184" r="72" fill="#0B1B33" />
            </svg>
          </div>
        )}
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 text-[13px] text-[#F6F4EF]/75 sm:text-[14px]">
              <li><NavLink href="/" className="underline-offset-4 hover:text-[#C6A560] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]">Home</NavLink></li>
              <li aria-hidden="true" className="text-[#C6A560]">/</li>
              <li aria-current="page" className="text-[#F6F4EF]">Careers</li>
            </ol>
          </nav>
          <h1 id="careers-title" className="mt-4 text-[34px] font-bold leading-tight sm:text-[44px] lg:text-[56px]">Careers at Moonlit</h1>
          <div aria-hidden="true" className="mt-4 h-0.5 w-14 bg-[#C6A560]" />
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#F6F4EF]/85 sm:text-[18px]">
            Global standards, local soul. Help us build Nepal&rsquo;s most trusted hotel management and franchise company.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <NavLink href="#apply"
              className="bg-[#C6A560] px-8 py-3.5 text-center text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33]">
              Join the talent list
            </NavLink>
            <NavLink href="#openings"
              className="border-2 border-[#F6F4EF]/60 px-8 py-3.5 text-center text-[13px] font-bold uppercase tracking-wide text-[#F6F4EF] transition-colors hover:border-[#C6A560] hover:text-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33]">
              Open positions
            </NavLink>
          </div>
        </div>
      </section>

      {/* 2. why join us */}
      <section aria-labelledby="why-title" className="bg-[#F6F4EF] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="why-title" className="text-[26px] font-bold leading-tight text-[#0B1B33] sm:text-[32px] lg:text-[36px]">Why join us</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5F6B7A] sm:text-[17px]">
              Our people are the heart of every Moonlit stay. We train them, trust them and grow with them.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <li key={w.title} className="border border-[#5F6B7A]/25 border-t-4 border-t-[#C6A560] bg-white p-6 shadow-[0_6px_20px_rgba(11,27,51,.07)]">
                <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1B33] text-[#C6A560]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{w.icon}</svg>
                </span>
                <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#0B1B33]">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5F6B7A]">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. where you could work */}
      <section aria-labelledby="where-title" className="bg-[#152A4D] py-12 text-[#F6F4EF] sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="where-title" className="text-[26px] font-bold leading-tight sm:text-[32px] lg:text-[36px]">Where you could work</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#F6F4EF]/80 sm:text-[17px]">
              Our brands are coming soon, and hotel details are added as each property is confirmed. Hiring and training begin in the pre-opening phase of every property.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((b) => (
              <li key={b.name} className="flex items-start gap-4 border border-[#F6F4EF]/20 p-5">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: b.color }}>
                  <span className="font-serif text-[14px] leading-none text-[#C6A560]">MHR</span>
                </span>
                <div>
                  <h3 className="text-[17px] font-bold leading-snug">{b.name}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#F6F4EF]/75">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. open positions and the talent list form */}
      <section className="bg-[#F6F4EF] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div id="openings" className="scroll-mt-40">
            <h2 className="text-[26px] font-bold leading-tight text-[#0B1B33] sm:text-[32px]">Open positions</h2>
            {jobs.length > 0 ? (
              <ul className="mt-6 space-y-3">
                {jobs.map((j) => (
                  <li key={j.title} className="flex flex-col gap-4 border border-[#5F6B7A]/25 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-[18px] font-bold text-[#0B1B33]">{j.title}</h3>
                      <p className="mt-1 text-[14px] text-[#5F6B7A]">{[j.brand, j.location, j.type].filter(Boolean).join(' · ')}</p>
                    </div>
                    <NavLink href="#apply"
                      className="border-2 border-[#A8842F] px-6 py-3 text-center text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33]">
                      Apply
                    </NavLink>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 border-l-4 border-[#C6A560] bg-white p-5 text-[15px] leading-relaxed text-[#5F6B7A] sm:text-base">
                There are no open positions right now. Join our talent list below and we will contact you when roles open.
              </p>
            )}
          </div>

          <div id="apply" className="mt-12 grid scroll-mt-40 gap-8 sm:mt-16 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
            <div>
              <h2 className="text-[26px] font-bold leading-tight text-[#0B1B33] sm:text-[32px]">Join the talent list</h2>
              <p className="mb-6 mt-3 text-[15px] leading-relaxed text-[#5F6B7A] sm:text-[17px]">Tell us who you are and where you would like to work.</p>
              <TalentForm />
            </div>

            <aside aria-label="Contact details" className="self-start bg-[#0B1B33] p-6 text-[#F6F4EF] sm:p-8 lg:mt-[7.25rem]">
              <h3 className="text-[20px] font-bold">Prefer to write?</h3>
              <div aria-hidden="true" className="mt-3 h-0.5 w-10 bg-[#C6A560]" />
              <ul className="mt-5 space-y-4 text-[15px]">
                <li><a href="mailto:marketing@moonlithotels.com" className="break-all underline-offset-4 hover:text-[#C6A560] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]">marketing@moonlithotels.com</a></li>
                <li><a href="mailto:moonlithotels@gmail.com" className="break-all underline-offset-4 hover:text-[#C6A560] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]">moonlithotels@gmail.com</a></li>
                <li className="text-[#F6F4EF]/80">Kathmandu, Nepal</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}