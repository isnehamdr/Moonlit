import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

const NavLink = ({ href, children, ...props }) => (
  <a href={href} {...props}>{children}</a>
)

const LOGO = '/images/logo.png'

/* ------------------------------- content ------------------------------- */
const announcements = [
  { label: 'Moonlit Circle:', text: 'One loyalty program for every Moonlit hotel. Join free when it launches.', link: 'Learn more', href: '/loyalty-program' },
  { label: 'Franchise:', text: 'Moonlit Select, Inn and Hearth first. Grand and Sanctuary by approval.', link: 'See how it works', href: '/services' },
  { label: 'For hotel owners:', text: 'Start with an Asset Health Check or a site visit.', link: 'Get in touch', href: '/contact-us' },
]

const brands = [
  { name: 'Moonlit Grand',     desc: "The city's address",             href: '/coming-soon', color: '#6B1E2E' },
  { name: 'Moonlit Sanctuary', desc: 'Restore in the mountains',       href: '/coming-soon', color: '#2F5D50' },
  { name: 'Moonlit Select',    desc: 'Smart, comfortable, dependable', href: '/coming-soon', color: '#2A6496' },
  { name: 'Moonlit Inn',       desc: 'Good rest on every road',        href: '/coming-soon', color: '#B5541C' },
  { name: 'Moonlit Hearth',    desc: 'Stay inside the story',          href: '/coming-soon', color: '#7B3F26' },
]
const about = [
  { name: 'Our story', desc: 'Vision and mission', href: '#who-title' },
  { name: 'Leadership', desc: 'The people behind MHR', href: '#leadership' },
  { name: 'Why owners choose us', desc: 'Our approach to your asset', href: '#why' },
]
const workwithus = [
  { name: 'Management', desc: 'We run your hotel, you own it', href: '/services#management' },
  { name: 'Asset Management', desc: 'We protect and grow asset value for owners and investors', href: '/services#assetmanagement' },
  { name: 'Franchise', desc: 'Operate under a Moonlit brand', href: '/services#franchise' },
  { name: 'Consulting and pre-opening', desc: 'Concept, budgets, SOPs, hiring', href: '/services#consulting' },
  { name: 'Conversion and rebranding', desc: 'Relaunch an existing hotel', href: '/services#conversion' },
]
/* The Career menu: only things the careers page really has (open positions, the talent list, why join us). */
const career = [
  { name: 'Open positions', desc: 'Roles across our hotels and head office', href: '/careers#openings' },
  { name: 'Join the talent list', desc: 'Tell us where you would like to work', href: '/careers#apply' },
  { name: 'Why join us', desc: 'The Moonlit Academy, global standards, local soul', href: '/careers' },
]
const partner = [
  {
    name: 'Who we partner with',
    desc: 'Hotel and resort owners seeking professional management and franchise opportunities.',
    href: '#who-we-partner-with',
  },
  {
    name: 'How it works',
    desc: 'A straightforward partnership process, from initial consultation to hotel operations.',
    href: '#how-it-works',
  },
  {
    name: 'Start your enquiry',
    desc: 'Get in touch with our team at marketing@moonlithotels.com.',
    href: '#enquiry',
  },
]

const menus = [
  { id: 'brands', kind: 'brands', label: 'Our brands', items: brands },
  { id: 'workwithus', kind: 'list', label: 'Work With Us', items: workwithus,
    image: { src: '/images/service.jpg', alt: 'Hotel management team at work', from: '#152A4D', to: '#0B1B33',
      title: 'Hotel & Resort Owners', text: 'One accountable team, from first sketch to sustained performance.',
      cta: 'Learn more', href: '/services' } },
  { id: 'career', kind: 'list', label: 'Career', items: career, footer: { name: 'Join the talent list', href: '/careers#apply' },
    image: { src: '/images/career.jpg', alt: 'The Moonlit team', from: '#0B1B33', to: '#A8842F',
      title: 'Careers at Moonlit', text: 'Global standards, local soul. Help us build Nepal\u2019s most trusted hotel management and franchise company.',
      cta: 'Open positions', href: '/careers' } },
  { id: 'about', kind: 'list', label: 'About', items: about,
    image: { src: '/images/about.jpg', alt: 'Kathmandu, where Moonlit Hotels & Resorts is based', from: '#152A4D', to: '#5F6B7A',
      title: 'Global standards, local soul', text: 'A Kathmandu-based team guiding hotels and resorts from first sketch to sustained performance.',
      cta: 'Learn more', href: '/about' } },
  { id: 'contact', kind: 'list', label: 'Contact Us', items: partner,
    image: { src: '/images/partner.jpg', alt: 'Hotel owner meeting the Moonlit team', from: '#0B1B33', to: '#152A4D',
      title: 'Contact Us', text: 'A partner through every season and market cycle. Start with a first conversation.',
      cta: 'Get in touch', href: '/contact-us' } },
]

const LOYALTY_HREF = '#moonlit-circle'      // used to find the section on the page
const LOYALTY_URL = '/#moonlit-circle'      // used as the real link (works from any page)
const HOME_PATH = '/'                       // change this if your homepage is not exactly "/"

/* ------------------------------- helpers ------------------------------- */
const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]'
const ringLight = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33]'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Smooth scroll to a section on the page (GSAP ScrollToPlugin) */
const NAV_OFFSET = 80 // keeps the section title clear of the sticky navbar

const scrollToSection = (hash) => {
  const el = document.querySelector(hash)
  if (!el) return
  if (prefersReducedMotion()) {
    el.scrollIntoView()
  } else {
    gsap.to(window, {
      duration: 5.0,
      ease: 'power2.inOut',
      scrollTo: { y: el, offsetY: NAV_OFFSET, autoKill: true },
    })
  }
  if (window.location.hash !== hash) window.history.pushState(null, '', hash)
}

/* On the homepage: smooth scroll. On any other page: go to the homepage section. */
const goToLoyalty = () => {
  if (window.location.pathname === HOME_PATH) {
    scrollToSection(LOYALTY_HREF)
  } else {
    window.location.assign(LOYALTY_URL)
  }
}

const Caret = ({ open }) => (
  <svg viewBox="0 0 10 6" aria-hidden="true" className="h-1.5 w-2.5 transition-transform duration-200" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
    <path d="M0 0h10L5 6z" fill="currentColor" />
  </svg>
)

/* ------------------------------- Moonlit Circle (loyalty program) ------------------------------- */
/* The Moonlit Circle emblem, drawn in code: a ring with the moon phases around a star */
function CircleEmblem({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={`text-[#C6A560] ${className}`}>
      <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".8" />
      <circle cx="24" cy="9" r="2.6" fill="currentColor" />
      <circle cx="10.5" cy="24" r="4" fill="currentColor" />
      <path d="M38 20a4 4 0 0 1 0 8z" fill="currentColor" />
      <circle cx="24" cy="39" r="3.4" fill="currentColor" />
      <path d="M24 17c.6 4 2 5.4 6 6-4 .6-5.4 2-6 6-.6-4-2-5.4-6-6 4-.6 5.4-2 6-6z" fill="currentColor" />
    </svg>
  )
}

/*
  Shown on the right of the bar at every size:
    phone  (under 768px)  emblem only
    tablet (768 to 1023)  emblem + name  (the menu is in the hamburger, so there is room)
    laptop (1024 to 1279) emblem only    (the five menu items need the space)
    desktop (1280 up)     emblem + name
*/
function CircleBadge() {
  return (
    <NavLink
      href={LOYALTY_URL}
      onClick={(e) => { e.preventDefault(); goToLoyalty() }}
      aria-label="Moonlit Circle loyalty program"
      title="Moonlit Circle loyalty program"
      className={`group flex shrink-0 items-center gap-2.5 rounded-sm ${ring}`}>
      <CircleEmblem className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[20deg] motion-reduce:transition-none md:h-11 md:w-11" />
      <span className="hidden leading-tight md:block lg:hidden xl:block">
        <span className="block font-serif text-[18px] text-[#C6A560] transition-colors group-hover:text-[#F6F4EF]">Moonlit Circle</span>
        <span className="block text-[9px] uppercase tracking-[.28em] text-[#C6A560]/80">Loyalty program</span>
      </span>
    </NavLink>
  )
}

/* ------------------------------- sub-components ------------------------------- */
function ItemList({ items, footer, onNavigate }) {
  return (
    <ul>
      {items.map((i) => (
        <li key={i.name} data-menu-item>
          <NavLink href={i.href} onClick={onNavigate}
            className="group block rounded-md px-4 py-3 hover:bg-[#152A4D] focus-visible:bg-[#152A4D] focus-visible:outline-none">
            <span className="block text-[15px] font-semibold text-[#0B1B33] group-hover:text-[#F6F4EF] group-focus-visible:text-[#F6F4EF]">{i.name}</span>
            <span className="block text-sm text-[#5F6B7A] group-hover:text-[#F6F4EF]/75 group-focus-visible:text-[#F6F4EF]/75">{i.desc}</span>
          </NavLink>
        </li>
      ))}
      {footer && (
        <li className="mt-1 border-t border-[#5F6B7A]/25 pt-1" data-menu-item>
          <NavLink href={footer.href} onClick={onNavigate}
            className="block rounded-md px-4 py-3 text-[15px] font-semibold text-[#A8842F] hover:bg-[#152A4D] hover:text-[#F6F4EF] focus-visible:bg-[#152A4D] focus-visible:text-[#F6F4EF] focus-visible:outline-none">
            {footer.name}
          </NavLink>
        </li>
      )}
    </ul>
  )
}

function BrandTile({ color }) {
  return (
    <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]"
      style={{ backgroundColor: color }}>
      <span className="font-serif text-[14px] leading-none text-[#C6A560]">MHR</span>
    </span>
  )
}

function BrandGrid({ items, footer, onNavigate, className }) {
  return (
    <div>
      <ul className={className}>
        {items.map((b) => (
          <li key={b.name} data-menu-item>
            <NavLink href={b.href} onClick={onNavigate}
              className="group flex items-center gap-3 rounded-lg p-3 hover:bg-[#152A4D] focus-visible:bg-[#152A4D] focus-visible:outline-none">
              <BrandTile color={b.color} />
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold text-[#0B1B33] group-hover:text-[#F6F4EF] group-focus-visible:text-[#F6F4EF]">{b.name}</span>
                <span className="block text-sm text-[#5F6B7A] group-hover:text-[#F6F4EF]/75 group-focus-visible:text-[#F6F4EF]/75">{b.desc}</span>
              </span>
            </NavLink>
          </li>
        ))}
      </ul>
      {footer && (
        <div className="mt-2 border-t border-[#5F6B7A]/25 pt-2" data-menu-item>
          <NavLink href={footer.href} onClick={onNavigate}
            className="inline-block rounded-md px-3 py-2 text-[15px] font-semibold text-[#A8842F] hover:bg-[#152A4D] hover:text-[#F6F4EF] focus-visible:bg-[#152A4D] focus-visible:text-[#F6F4EF] focus-visible:outline-none">
            {footer.name}
          </NavLink>
        </div>
      )}
    </div>
  )
}

function MenuImage({ src, alt, title, text, cta, href, from, to, className = '', compact = false, onNavigate }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden ${compact ? 'rounded-lg' : ''} ${className}`} data-menu-image>
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}>
          <svg viewBox="0 0 200 200" className="absolute -right-10 top-1/2 h-[130%] w-auto -translate-y-1/2 opacity-30">
            <circle cx="100" cy="100" r="95" fill="none" stroke="#C6A560" strokeWidth="1" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="#C6A560" strokeWidth=".8" />
            <circle cx="100" cy="100" r="32" fill="#C6A560" fillOpacity=".55" />
            <circle cx="114" cy="92" r="30" fill={from} />
          </svg>
        </div>
      )}

      {compact ? (
        <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1B33]/90 via-[#0B1B33]/55 to-transparent px-4 pb-4 pt-12 text-[14px] font-semibold leading-snug text-[#F6F4EF]">
          {title}
        </p>
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0B1B33]/85 via-[#0B1B33]/50 to-[#0B1B33]/10" />
          <div className="relative flex h-full flex-col justify-center p-8 xl:p-12">
            <h3 className="max-w-sm text-[28px] font-bold leading-tight text-[#F6F4EF] xl:text-[32px]">{title}</h3>
            <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-[#F6F4EF] xl:text-[18px]">{text}</p>
            <NavLink href={href} onClick={onNavigate}
              className="mt-7 inline-block w-fit border-2 border-[#F6F4EF] px-10 py-3.5 text-[13px] font-bold uppercase tracking-wide text-[#F6F4EF] transition-colors hover:bg-[#F6F4EF] hover:text-[#0B1B33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33]">
              {cta}
            </NavLink>
          </div>
        </>
      )}
    </div>
  )
}

/* ------------------------------- Announcement with GSAP crossfade ------------------------------- */
function Announcement() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = announcements.length
  const textRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) { setPaused(true); return }
  }, [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000)
    return () => clearInterval(t)
  }, [paused, n])

  useLayoutEffect(() => {
    if (!textRef.current || prefersReducedMotion()) return
    gsap.fromTo(textRef.current, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
  }, [i])

  const a = announcements[i]
  const arrow = `flex h-8 w-8 shrink-0 items-center justify-center text-[#C6A560] hover:text-[#F6F4EF] ${ring}`
  return (
    <div role="region" aria-roledescription="carousel" aria-label="Announcements"
      className="bg-[#152A4D] text-[#F6F4EF]"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="mx-auto flex min-h-[44px] max-w-7xl items-center gap-1 px-2 py-1.5 sm:px-4">
        <button type="button" aria-label="Previous announcement" className={arrow} onClick={() => setI((i - 1 + n) % n)}>
          <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2"><path d="M7 1 1.5 6 7 11z" fill="currentColor" /></svg>
        </button>
        <p ref={textRef} aria-live="polite" className="flex-1 text-center text-[12px] leading-snug sm:text-[13px]">
          <span className="font-bold uppercase text-[#C6A560]">{a.label}</span>{' '}
          {a.text}{' '}
          <NavLink href={a.href} className="whitespace-nowrap font-semibold underline underline-offset-2 hover:text-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]">
            {a.link}
          </NavLink>
        </p>
        <button type="button" aria-label="Next announcement" className={arrow} onClick={() => setI((i + 1) % n)}>
          <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2"><path d="M1 1l5.5 5L1 11z" fill="currentColor" /></svg>
        </button>
      </div>
    </div>
  )
}

/* ------------------------------- Search band ------------------------------- */
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const addDays = (s, n) => { const d = new Date(`${s}T00:00:00`); d.setDate(d.getDate() + n); return iso(d) }
const fmt = (s) => new Date(`${s}T00:00:00`)
  .toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
  .replace(/(\d+), (\d{4})/, '$1 $2')
const fmtShort = (s) => new Date(`${s}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

const box = 'rounded-sm border border-[#5F6B7A]/40 bg-white focus-within:ring-2 focus-within:ring-[#0B1B33]'

function DateField({ label, value, min, onChange }) {
  return (
    <label className="relative flex h-12 min-w-0 flex-1 cursor-pointer flex-col justify-center px-3">
      <span className="text-[10px] uppercase leading-none text-[#5F6B7A]">{label}</span>
      <span className="mt-1 truncate text-[13px] font-semibold uppercase leading-none text-[#0B1B33]">{fmt(value)}</span>
      <input type="date" value={value} min={min} aria-label={label}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        onClick={(e) => { try { e.currentTarget.showPicker?.() } catch (_) {} }}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
    </label>
  )
}

function Stepper({ label, value, min, max, onChange }) {
  const btn = `flex h-9 w-9 items-center justify-center rounded-full border border-[#0B1B33]/40 text-xl leading-none text-[#0B1B33] hover:bg-[#0B1B33] hover:text-[#F6F4EF] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#0B1B33] ${ringLight}`
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-[15px] font-semibold text-[#0B1B33]">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)} className={btn}>&minus;</button>
        <span className="w-5 text-center text-[15px] font-semibold text-[#0B1B33]" aria-live="polite">{value}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)} className={btn}>+</button>
      </div>
    </div>
  )
}

function SearchBand({ onSearch, panelOpen, setPanelOpen }) {
  const [dest, setDest] = useState('')
  const [checkIn, setCheckIn] = useState(() => iso(new Date()))
  const [checkOut, setCheckOut] = useState(() => addDays(iso(new Date()), 1))
  const [rooms, setRooms] = useState(1)
  const [guests, setGuests] = useState(1)
  const [rate, setRate] = useState('')
  const [guestOpen, setGuestOpen] = useState(false)
  const guestRef = useRef(null)
  const bandRef = useRef(null)
  const formRef = useRef(null)

  useEffect(() => {
    const onDown = (e) => {
      if (guestRef.current && !guestRef.current.contains(e.target)) setGuestOpen(false)
      if (bandRef.current && !bandRef.current.contains(e.target)) setPanelOpen(false)
    }
    const onKey = (e) => { if (e.key === 'Escape') { setGuestOpen(false); setPanelOpen(false) } }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey) }
  }, [setPanelOpen])

  // GSAP-driven mobile panel open
  useEffect(() => {
    if (!formRef.current) return
    if (window.matchMedia('(min-width: 1024px)').matches) return
    if (prefersReducedMotion()) return
    if (panelOpen) {
      gsap.fromTo(formRef.current, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.45, ease: 'power3.out' })
    } else {
      gsap.to(formRef.current, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in' })
    }
  }, [panelOpen])

  const changeCheckIn = (v) => { setCheckIn(v); if (checkOut <= v) setCheckOut(addDays(v, 1)) }
  const changeRooms = (v) => { setRooms(v); if (guests < v) setGuests(v) }

  const submit = (e) => {
    e.preventDefault()
    setPanelOpen(false)
    const params = { destination: dest.trim(), checkin: checkIn, checkout: checkOut, rooms, guests, rate }
    if (onSearch) return onSearch(params)
    const q = new URLSearchParams(Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null)))
    window.location.assign(`/find-a-hotel?${q.toString()}`)
  }

  const guestLabel = `${rooms} ROOM${rooms > 1 ? 'S' : ''}, ${guests} GUEST${guests > 1 ? 'S' : ''}`
  const summaryMain = dest.trim() || 'Where to?'
  const summarySub = `${fmtShort(checkIn)} - ${fmtShort(checkOut)} · ${rooms} room${rooms > 1 ? 's' : ''} · ${guests} guest${guests > 1 ? 's' : ''}`

  return (
    <></>
    // <section ref={bandRef} aria-label="Find a stay" className="relative z-10 border-b border-[#5F6B7A]/25 bg-[#F6F4EF]">
    //   <div className="lg:hidden">
    //     <button type="button" aria-expanded={panelOpen} aria-controls="search-panel" onClick={() => setPanelOpen(!panelOpen)}
    //       className={`mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4 text-left sm:px-6 ${ringLight}`}>
    //       <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 text-[#5F6B7A]">
    //         <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    //         <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
    //       </svg>
    //       <span className="min-w-0 flex-1">
    //         <span className="block truncate text-[14px] font-semibold leading-tight text-[#0B1B33]">{summaryMain}</span>
    //         <span className="block truncate text-[12px] leading-tight text-[#5F6B7A]">{summarySub}</span>
    //       </span>
    //       <span className="shrink-0 rounded-sm bg-[#C6A560] px-4 py-2 text-[12px] font-bold uppercase tracking-wide text-[#0B1B33]">
    //         {panelOpen ? 'Close' : 'Search'}
    //       </span>
    //     </button>
    //   </div>

    //   <form ref={formRef} id="search-panel" onSubmit={submit} autoComplete="off" role="search"
    //     className={`${panelOpen ? '' : 'hidden'} absolute inset-x-0 top-full overflow-hidden border-t border-[#5F6B7A]/25 bg-[#F6F4EF] shadow-[0_14px_28px_rgba(11,27,51,.25)] lg:static lg:block lg:!h-auto lg:!opacity-100 lg:overflow-visible lg:border-0 lg:shadow-none`}>
    //     <div className="mx-auto grid max-h-[calc(100svh-140px)] max-w-7xl grid-cols-2 gap-2 overflow-y-auto px-4 py-4 sm:gap-3 sm:px-6 lg:flex lg:items-stretch lg:px-8 lg:py-3">
    //       <label className={`${box} col-span-2 flex h-12 min-w-0 items-center gap-3 px-3 lg:flex-[2.3]`}>
    //         <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 text-[#5F6B7A]">
    //           <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    //           <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
    //         </svg>
    //         <span className="sr-only">Destination</span>
    //         <input type="text" value={dest} onChange={(e) => setDest(e.target.value)} placeholder="Enter destination"
    //           className="w-full min-w-0 bg-transparent text-[14px] text-[#0B1B33] placeholder:text-[#5F6B7A] focus:outline-none" />
    //       </label>

    //       <div className={`${box} col-span-2 flex divide-x divide-[#5F6B7A]/40 lg:flex-[2]`}>
    //         <DateField label="Check in" value={checkIn} min={iso(new Date())} onChange={changeCheckIn} />
    //         <DateField label="Check out" value={checkOut} min={addDays(checkIn, 1)} onChange={setCheckOut} />
    //       </div>

    //       <div ref={guestRef} className="relative col-span-2 sm:col-span-1 lg:flex-[1.4]">
    //         <button type="button" aria-haspopup="dialog" aria-expanded={guestOpen} onClick={() => setGuestOpen(!guestOpen)}
    //           className={`${box} flex h-12 w-full items-center justify-between gap-2 px-3 text-left ${ringLight}`}>
    //           <span className="truncate text-[13px] font-semibold text-[#0B1B33]">{guestLabel}</span>
    //           <span className="text-[#5F6B7A]"><Caret open={guestOpen} /></span>
    //         </button>
    //         {guestOpen && (
    //           <div role="dialog" aria-label="Rooms and guests"
    //             className="mt-2 w-full min-w-[260px] rounded-xl border border-[#5F6B7A]/25 bg-[#F6F4EF] p-4 lg:absolute lg:left-0 lg:top-full lg:z-20 lg:border-0 lg:shadow-[0_12px_32px_rgba(11,27,51,.25)]">
    //             <Stepper label="Rooms" value={rooms} min={1} max={9} onChange={changeRooms} />
    //             <Stepper label="Guests" value={guests} min={rooms} max={20} onChange={setGuests} />
    //             <button type="button" onClick={() => setGuestOpen(false)}
    //               className={`mt-3 w-full rounded-md bg-[#C6A560] px-5 py-2.5 text-sm font-bold uppercase text-[#0B1B33] hover:bg-[#A8842F] ${ringLight}`}>
    //               Done
    //             </button>
    //           </div>
    //         )}
    //       </div>

    //       <label className={`${box} relative col-span-2 flex h-12 items-center sm:col-span-1 lg:flex-[1.2]`}>
    //         <span className="sr-only">Special rates</span>
    //         <select value={rate} onChange={(e) => setRate(e.target.value)}
    //           className="h-full w-full cursor-pointer appearance-none bg-transparent px-3 pr-9 text-[13px] font-semibold uppercase text-[#0B1B33] focus:outline-none">
    //           <option value="">Special rates</option>
    //           <option value="circle">Moonlit Circle member rate</option>
    //         </select>
    //         <span className="pointer-events-none absolute right-3 text-[#5F6B7A]"><Caret /></span>
    //       </label>

    //       <button type="submit"
    //         className={`col-span-2 h-12 rounded-sm bg-[#C6A560] px-8 text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF] lg:w-40 ${ringLight}`}>
    //         Search
    //       </button>
    //     </div>
    //   </form>
    // </section>
  )
}

/* ------------------------------- Dropdown panel with GSAP ------------------------------- */
function DropdownPanel({ menu, onNavigate }) {
  const panelRef = useRef(null)

  useLayoutEffect(() => {
    if (!panelRef.current) return
    if (prefersReducedMotion()) return
    const el = panelRef.current
    const items = el.querySelectorAll('[data-menu-item]')
    const image = el.querySelector('[data-menu-image]')

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo(el, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35 })
    if (items.length) tl.fromTo(items, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.035 }, '-=0.2')
    if (image) tl.fromTo(image, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.5 }, '-=0.35')
    return () => { tl.kill() }
  }, [])

  return (
    <div id={`panel-${menu.id}`} ref={panelRef} className="pointer-events-none absolute inset-x-0 top-full px-4 lg:px-6">
      <div className={`pointer-events-auto mx-auto overflow-hidden bg-[#F6F4EF] shadow-[0_14px_32px_rgba(0,0,0,.35)] ${menu.kind === 'brands' ? 'max-w-[900px]' : 'flex max-w-[1240px]'}`}>
        <div className={menu.kind === 'brands' ? 'w-full p-5 xl:p-8' : 'w-[36%] shrink-0 p-5 xl:p-8'}>
          {menu.kind === 'brands'
            ? <BrandGrid items={menu.items} onNavigate={onNavigate} className="grid grid-cols-2 gap-2 sm:grid-cols-3" />
            : <ItemList items={menu.items} footer={menu.footer} onNavigate={onNavigate} />}
        </div>
        {menu.kind !== 'brands' && (
          <MenuImage {...menu.image} onNavigate={onNavigate} className="min-h-[380px] flex-1 xl:min-h-[460px]" />
        )}
      </div>
    </div>
  )
}

/* ------------------------------- Main Navbar ------------------------------- */
export default function Navbar({ onSearch }) {
  const [open, setOpen] = useState(null)
  const [drawer, setDrawer] = useState(false)       // the full-screen menu is on the page
  const [drawerIn, setDrawerIn] = useState(false)   // it has slid in
  const [drawerSection, setDrawerSection] = useState(null)
  const [barHidden, setBarHidden] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const barRef = useRef(null)
  const closeBtn = useRef(null)
  const timer = useRef(null)
  const searchOpenRef = useRef(false)
  const drawerRef = useRef(null)
  const drawerContentRef = useRef(null)
  const closingRef = useRef(false)

  const openDrawer = () => { closingRef.current = false; setDrawer(true) }

  /* One close function for every way of closing (X, Escape, a link, Book now): it always slides out first. */
  const closeDrawer = () => {
    if (closingRef.current) return
    closingRef.current = true
    setDrawerIn(false)
    if (!drawerRef.current || prefersReducedMotion()) { setDrawer(false); return }
    gsap.to(drawerRef.current, { xPercent: 100, duration: 0.38, ease: 'power3.in', onComplete: () => setDrawer(false) })
  }
  const bookNow = () => { setSearchOpen(true); setBarHidden(false); closeDrawer() }

  useEffect(() => { searchOpenRef.current = searchOpen }, [searchOpen])

  useEffect(() => {
    const onDown = (e) => { if (barRef.current && !barRef.current.contains(e.target)) setOpen(null) }
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); closeDrawer() } }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey) }
  }, [])

  // arriving from another page via /#moonlit-circle: scroll to the section once the page has loaded
  useEffect(() => {
    if (window.location.pathname !== HOME_PATH || window.location.hash !== LOYALTY_HREF) return
    const t = setTimeout(() => scrollToSection(LOYALTY_HREF), 400)
    return () => clearTimeout(t)
  }, [])

  // hide the main bar when scrolling down, show it again when scrolling up
  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const update = () => {
      ticking = false
      const y = Math.max(0, window.scrollY)
      const dy = y - lastY
      if (searchOpenRef.current) { lastY = y; return }
      if (y < 80) { setBarHidden(false); lastY = y; return }
      if (dy > 8) { setBarHidden(true); setOpen(null); lastY = y }
      else if (dy < -8) { setBarHidden(false); lastY = y }
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawer])

  // slide the full-screen menu in with GSAP
  useLayoutEffect(() => {
    if (!drawer || !drawerRef.current) return
    if (prefersReducedMotion()) {
      gsap.set(drawerRef.current, { xPercent: 0, opacity: 1 })
      setDrawerIn(true)
      closeBtn.current?.focus()
      return
    }
    const ctx = gsap.context(() => {
      gsap.set(drawerRef.current, { xPercent: 100 })
      const tl = gsap.timeline({ onStart: () => setDrawerIn(true), onComplete: () => closeBtn.current?.focus() })
      tl.to(drawerRef.current, { xPercent: 0, duration: 0.5, ease: 'power3.out' })
      if (drawerContentRef.current) {
        const items = drawerContentRef.current.querySelectorAll('[data-drawer-item]')
        if (items.length) tl.fromTo(items, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' }, '-=0.25')
      }
    }, drawerRef)
    return () => ctx.revert()
  }, [drawer])

  // close the menu if the window grows to laptop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const on = () => { if (mq.matches) { closingRef.current = false; setDrawerIn(false); setDrawer(false) } }
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  const hoverOpen = (id) => { clearTimeout(timer.current); setOpen(id) }
  const hoverClose = () => { timer.current = setTimeout(() => setOpen(null), 140) }
  const closeAll = () => { setOpen(null); closeDrawer() }

  /* smaller text and spacing on laptops (1024 to 1279), so five menu items and the Moonlit Circle logo fit */
  const topBtn = (active) =>
    `flex h-[72px] items-center gap-1.5 px-2.5 text-[12px] font-semibold uppercase tracking-wide hover:text-[#C6A560] xl:px-4 xl:text-[13px] ${active ? 'text-[#C6A560]' : 'text-[#F6F4EF]'} ${ring}`

  return (
    <>
      {/* <Announcement /> */}

      <div
        className={`sticky z-50 transition-[top] duration-300 ease-out motion-reduce:transition-none ${barHidden ? '-top-[60px] md:-top-[78px]' : 'top-0'}`}
        onFocus={() => setBarHidden(false)}
      >
        <header className="relative z-20 bg-[#0B1B33] text-[#F6F4EF]" ref={barRef}>
          <nav aria-label="Main" className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-3 px-4 md:h-[78px] lg:gap-4 lg:px-6">
            <NavLink href="/" aria-label="Moonlit Hotels & Resorts home" className={`shrink-0 rounded-sm ${ring}`}>
              <img src={LOGO} alt="Moonlit Hotels & Resorts" className="h-10 w-auto md:h-[72px]" />
            </NavLink>

            {/* menu: laptop and desktop only */}
            <ul className="hidden items-center lg:flex">
              {menus.map((m) => (
                <li key={m.id} onMouseEnter={() => hoverOpen(m.id)} onMouseLeave={hoverClose}>
                  <button type="button" aria-expanded={open === m.id} aria-controls={`panel-${m.id}`}
                    onClick={() => setOpen(open === m.id ? null : m.id)} className={topBtn(open === m.id)}>
                    {m.label}<Caret open={open === m.id} />
                  </button>
                  {open === m.id && <DropdownPanel menu={m} onNavigate={closeAll} />}
                </li>
              ))}
            </ul>

            {/* right side: Moonlit Circle loyalty program, and the hamburger on tablet and phone */}
            <div className="flex items-center gap-2 sm:gap-4">
              <CircleBadge />
              <button type="button" aria-label="Open menu" aria-expanded={drawerIn} onClick={openDrawer}
                className={`rounded-md p-2 text-[#F6F4EF] hover:text-[#C6A560] lg:hidden ${ring}`}>
                <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
                  <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.8" fill="none" />
                </svg>
              </button>
            </div>
          </nav>
        </header>

        <SearchBand onSearch={onSearch} panelOpen={searchOpen} setPanelOpen={setSearchOpen} />
      </div>

      {/* full-screen menu (phone and tablet) */}
      {drawer && (
        <div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-[#0B1B33] text-[#F6F4EF] lg:hidden">
          <div className="flex h-[60px] shrink-0 items-center justify-between px-4 sm:px-8 md:h-[78px]">
            <NavLink href="/" onClick={closeAll} aria-label="Moonlit Hotels & Resorts home" className={`rounded-sm ${ring}`}>
              <img src={LOGO} alt="Moonlit Hotels & Resorts" className="h-10 w-auto md:h-[72px]" />
            </NavLink>
            <button type="button" ref={closeBtn} aria-label="Close menu" onClick={closeDrawer}
              className={`rounded-md p-2 transition-transform duration-300 hover:rotate-90 hover:text-[#C6A560] motion-reduce:transition-none ${ring}`}>
              <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
                <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            </button>
          </div>

          <div ref={drawerContentRef} className="flex min-h-0 flex-1 flex-col">
            <ul className="min-h-0 flex-1 overflow-y-auto px-4 pb-4 sm:px-8">
              {menus.map((m) => (
                <li key={m.id} data-drawer-item className="border-t border-[#F6F4EF]/15">
                  <button type="button" aria-expanded={drawerSection === m.id}
                    onClick={() => setDrawerSection(drawerSection === m.id ? null : m.id)}
                    className={`flex w-full items-center justify-between py-4 text-left text-[16px] font-semibold uppercase tracking-wide hover:text-[#C6A560] sm:py-5 sm:text-[18px] ${drawerSection === m.id ? 'text-[#C6A560]' : ''} ${ring}`}>
                    {m.label}<Caret open={drawerSection === m.id} />
                  </button>
                  {drawerSection === m.id && (
                    <div className="mb-3 rounded-xl bg-[#F6F4EF] p-2 sm:flex sm:gap-3 sm:p-3">
                      <div className="sm:min-w-0 sm:flex-1">
                        {m.kind === 'brands'
                          ? <BrandGrid items={m.items} footer={m.footer} onNavigate={closeAll} className="grid gap-1 sm:grid-cols-2" />
                          : <ItemList items={m.items} footer={m.footer} onNavigate={closeAll} />}
                      </div>
                      {m.kind === 'list' && <MenuImage {...m.image} compact className="hidden min-h-[200px] sm:block sm:w-44 md:w-56" />}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Moonlit Circle loyalty program */}
            <NavLink
              href={LOYALTY_URL}
              onClick={(e) => {
                e.preventDefault()
                closeAll()
                // wait for the menu to slide out and unlock the page, then scroll or navigate
                setTimeout(goToLoyalty, 450)
              }}
              data-drawer-item
              className={`group mx-4 mb-3 flex shrink-0 items-center gap-4 rounded-xl border border-[#C6A560]/50 p-4 transition-colors hover:bg-[#152A4D] sm:mx-8 ${ring}`}>
              <CircleEmblem className="h-12 w-12 shrink-0 transition-transform duration-500 group-hover:rotate-[20deg] motion-reduce:transition-none" />
              <span className="min-w-0 flex-1">
                <span className="block font-serif text-[20px] leading-tight text-[#C6A560]">Moonlit Circle</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-[#F6F4EF]/75">Join free, stay and earn, and rise through the moon phases.</span>
              </span>
              <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2 shrink-0 text-[#C6A560]"><path d="M1 1l5.5 5L1 11z" fill="currentColor" /></svg>
            </NavLink>

            <div data-drawer-item className="shrink-0 space-y-3 border-t border-[#F6F4EF]/15 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-8">
              <button type="button" onClick={bookNow}
                className={`flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#C6A560] px-6 text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] ${ring}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                  <rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                Book now
              </button>
              <NavLink href="/contact-us" onClick={closeAll}
                className={`block rounded-sm border-2 border-[#F6F4EF]/40 px-6 py-3 text-center text-[13px] font-bold uppercase tracking-wide text-[#F6F4EF] transition-colors hover:border-[#C6A560] hover:text-[#C6A560] ${ring}`}>
                Contact Us
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


// import { useEffect, useRef, useState, useLayoutEffect } from 'react'
// import gsap from 'gsap'
// import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

// gsap.registerPlugin(ScrollToPlugin)

// const NavLink = ({ href, children, ...props }) => (
//   <a href={href} {...props}>{children}</a>
// )

// const LOGO = '/images/logo.png'

// /* ------------------------------- content ------------------------------- */
// const announcements = [
//   { label: 'Moonlit Circle:', text: 'One loyalty program for every Moonlit hotel. Join free when it launches.', link: 'Learn more', href: '/loyalty-program' },
//   { label: 'Franchise:', text: 'Moonlit Select, Inn and Hearth first. Grand and Sanctuary by approval.', link: 'See how it works', href: '/services' },
//   { label: 'For hotel owners:', text: 'Start with an Asset Health Check or a site visit.', link: 'Get in touch', href: '/contact-us' },
// ]

// const brands = [
//   { name: 'Moonlit Grand',     desc: "The city's address",             href: '/coming-soon', color: '#6B1E2E' },
//   { name: 'Moonlit Sanctuary', desc: 'Restore in the mountains',       href: '/coming-soon', color: '#2F5D50' },
//   { name: 'Moonlit Select',    desc: 'Smart, comfortable, dependable', href: '/coming-soon', color: '#2A6496' },
//   { name: 'Moonlit Inn',       desc: 'Good rest on every road',        href: '/coming-soon', color: '#B5541C' },
//   { name: 'Moonlit Hearth',    desc: 'Stay inside the story',          href: '/coming-soon', color: '#7B3F26' },
// ]
// const about = [
//   { name: 'Our story', desc: 'Vision and mission', href: '/about' },
//   { name: 'Leadership', desc: 'The people behind MHR', href: '/about' },
//   { name: 'Why owners choose us', desc: 'Our approach to your asset', href: '/about' },
// ]
// const workwithus = [
//   { name: 'Management', desc: 'We run your hotel, you own it', href: '/services#management' },
//   { name: 'Asset Management', desc: 'We protect and grow asset value for owners and investors', href: '/services#assetmanagement' },
//   { name: 'Franchise', desc: 'Operate under a Moonlit brand', href: '/services#franchise' },
//   { name: 'Consulting and pre-opening', desc: 'Concept, budgets, SOPs, hiring', href: '/services#consulting' },
//   { name: 'Conversion and rebranding', desc: 'Relaunch an existing hotel', href: '/services#conversion' },
// ]
// /* The Career menu: only things the careers page really has (open positions, the talent list, why join us). */
// const career = [
//   { name: 'Open positions', desc: 'Roles across our hotels and head office', href: '/careers#openings' },
//   { name: 'Join the talent list', desc: 'Tell us where you would like to work', href: '/careers#apply' },
//   { name: 'Why join us', desc: 'The Moonlit Academy, global standards, local soul', href: '/careers' },
// ]
// const partner = [
//   { name: 'Start a franchise conversation', desc: 'Brand, standards and training', href: '/services/franchise' },
//   { name: 'Book an Asset Health Check', desc: 'For hotel and resort owners', href: '/contact-us' },
//   { name: 'Contact the team', desc: 'marketing@moonlithotels.com', href: '/contact-us' },
// ]

// const menus = [
//   { id: 'brands', kind: 'brands', label: 'Our brands', items: brands },
//   { id: 'workwithus', kind: 'list', label: 'Work With Us', items: workwithus,
//     image: { src: '/images/service.jpg', alt: 'Hotel management team at work', from: '#152A4D', to: '#0B1B33',
//       title: 'Hotel & Resort Owners', text: 'One accountable team, from first sketch to sustained performance.',
//       cta: 'Learn more', href: '/services' } },
//   { id: 'career', kind: 'list', label: 'Career', items: career, footer: { name: 'Join the talent list', href: '/careers#apply' },
//     image: { src: '/images/career.jpg', alt: 'The Moonlit team', from: '#0B1B33', to: '#A8842F',
//       title: 'Careers at Moonlit', text: 'Global standards, local soul. Help us build Nepal\u2019s most trusted hotel management and franchise company.',
//       cta: 'Open positions', href: '/careers' } },
//   { id: 'about', kind: 'list', label: 'About', items: about,
//     image: { src: '/images/about.jpg', alt: 'Kathmandu, where Moonlit Hotels & Resorts is based', from: '#152A4D', to: '#5F6B7A',
//       title: 'Global standards, local soul', text: 'A Kathmandu-based team guiding hotels and resorts from first sketch to sustained performance.',
//       cta: 'Learn more', href: '/about' } },
//   { id: 'contact', kind: 'list', label: 'Contact Us', items: partner,
//     image: { src: '/images/partner.jpg', alt: 'Hotel owner meeting the Moonlit team', from: '#0B1B33', to: '#152A4D',
//       title: 'Contact Us', text: 'A partner through every season and market cycle. Start with a first conversation.',
//       cta: 'Get in touch', href: '/contact-us' } },
// ]

// const LOYALTY_HREF = '#moonlit-circle'

// /* ------------------------------- helpers ------------------------------- */
// const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]'
// const ringLight = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33]'

// const prefersReducedMotion = () =>
//   typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// /* Smooth scroll to a section on the page (GSAP ScrollToPlugin) */
// const NAV_OFFSET = 80 // keeps the section title clear of the sticky navbar

// const scrollToSection = (hash) => {
//   const el = document.querySelector(hash)
//   if (!el) return
//   if (prefersReducedMotion()) {
//     el.scrollIntoView()
//   } else {
//     gsap.to(window, {
//       duration: 5.0,
//       ease: 'power2.inOut',
//       scrollTo: { y: el, offsetY: NAV_OFFSET, autoKill: true },
//     })
//   }
//   window.history.pushState(null, '', hash)
// }
// const Caret = ({ open }) => (
//   <svg viewBox="0 0 10 6" aria-hidden="true" className="h-1.5 w-2.5 transition-transform duration-200" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
//     <path d="M0 0h10L5 6z" fill="currentColor" />
//   </svg>
// )

// /* ------------------------------- Moonlit Circle (loyalty program) ------------------------------- */
// /* The Moonlit Circle emblem, drawn in code: a ring with the moon phases around a star */
// function CircleEmblem({ className = '' }) {
//   return (
//     <svg viewBox="0 0 48 48" aria-hidden="true" className={`text-[#C6A560] ${className}`}>
//       <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
//       <circle cx="24" cy="24" r="17" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth=".8" />
//       <circle cx="24" cy="9" r="2.6" fill="currentColor" />
//       <circle cx="10.5" cy="24" r="4" fill="currentColor" />
//       <path d="M38 20a4 4 0 0 1 0 8z" fill="currentColor" />
//       <circle cx="24" cy="39" r="3.4" fill="currentColor" />
//       <path d="M24 17c.6 4 2 5.4 6 6-4 .6-5.4 2-6 6-.6-4-2-5.4-6-6 4-.6 5.4-2 6-6z" fill="currentColor" />
//     </svg>
//   )
// }

// /*
//   Shown on the right of the bar at every size:
//     phone  (under 768px)  emblem only
//     tablet (768 to 1023)  emblem + name  (the menu is in the hamburger, so there is room)
//     laptop (1024 to 1279) emblem only    (the five menu items need the space)
//     desktop (1280 up)     emblem + name
// */
// function CircleBadge() {
//   return (
//     <NavLink
//       href={LOYALTY_HREF}
//       onClick={(e) => { e.preventDefault(); scrollToSection(LOYALTY_HREF) }}
//       aria-label="Moonlit Circle loyalty program"
//       title="Moonlit Circle loyalty program"
//       className={`group flex shrink-0 items-center gap-2.5 rounded-sm ${ring}`}>
//       <CircleEmblem className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[20deg] motion-reduce:transition-none md:h-11 md:w-11" />
//       <span className="hidden leading-tight md:block lg:hidden xl:block">
//         <span className="block font-serif text-[18px] text-[#C6A560] transition-colors group-hover:text-[#F6F4EF]">Moonlit Circle</span>
//         <span className="block text-[9px] uppercase tracking-[.28em] text-[#C6A560]/80">Loyalty program</span>
//       </span>
//     </NavLink>
//   )
// }

// /* ------------------------------- sub-components ------------------------------- */
// function ItemList({ items, footer, onNavigate }) {
//   return (
//     <ul>
//       {items.map((i) => (
//         <li key={i.name} data-menu-item>
//           <NavLink href={i.href} onClick={onNavigate}
//             className="group block rounded-md px-4 py-3 hover:bg-[#152A4D] focus-visible:bg-[#152A4D] focus-visible:outline-none">
//             <span className="block text-[15px] font-semibold text-[#0B1B33] group-hover:text-[#F6F4EF] group-focus-visible:text-[#F6F4EF]">{i.name}</span>
//             <span className="block text-sm text-[#5F6B7A] group-hover:text-[#F6F4EF]/75 group-focus-visible:text-[#F6F4EF]/75">{i.desc}</span>
//           </NavLink>
//         </li>
//       ))}
//       {footer && (
//         <li className="mt-1 border-t border-[#5F6B7A]/25 pt-1" data-menu-item>
//           <NavLink href={footer.href} onClick={onNavigate}
//             className="block rounded-md px-4 py-3 text-[15px] font-semibold text-[#A8842F] hover:bg-[#152A4D] hover:text-[#F6F4EF] focus-visible:bg-[#152A4D] focus-visible:text-[#F6F4EF] focus-visible:outline-none">
//             {footer.name}
//           </NavLink>
//         </li>
//       )}
//     </ul>
//   )
// }

// function BrandTile({ color }) {
//   return (
//     <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]"
//       style={{ backgroundColor: color }}>
//       <span className="font-serif text-[14px] leading-none text-[#C6A560]">MHR</span>
//     </span>
//   )
// }

// function BrandGrid({ items, footer, onNavigate, className }) {
//   return (
//     <div>
//       <ul className={className}>
//         {items.map((b) => (
//           <li key={b.name} data-menu-item>
//             <NavLink href={b.href} onClick={onNavigate}
//               className="group flex items-center gap-3 rounded-lg p-3 hover:bg-[#152A4D] focus-visible:bg-[#152A4D] focus-visible:outline-none">
//               <BrandTile color={b.color} />
//               <span className="min-w-0">
//                 <span className="block text-[15px] font-semibold text-[#0B1B33] group-hover:text-[#F6F4EF] group-focus-visible:text-[#F6F4EF]">{b.name}</span>
//                 <span className="block text-sm text-[#5F6B7A] group-hover:text-[#F6F4EF]/75 group-focus-visible:text-[#F6F4EF]/75">{b.desc}</span>
//               </span>
//             </NavLink>
//           </li>
//         ))}
//       </ul>
//       {footer && (
//         <div className="mt-2 border-t border-[#5F6B7A]/25 pt-2" data-menu-item>
//           <NavLink href={footer.href} onClick={onNavigate}
//             className="inline-block rounded-md px-3 py-2 text-[15px] font-semibold text-[#A8842F] hover:bg-[#152A4D] hover:text-[#F6F4EF] focus-visible:bg-[#152A4D] focus-visible:text-[#F6F4EF] focus-visible:outline-none">
//             {footer.name}
//           </NavLink>
//         </div>
//       )}
//     </div>
//   )
// }

// function MenuImage({ src, alt, title, text, cta, href, from, to, className = '', compact = false, onNavigate }) {
//   const [failed, setFailed] = useState(false)
//   return (
//     <div className={`relative overflow-hidden ${compact ? 'rounded-lg' : ''} ${className}`} data-menu-image>
//       {src && !failed ? (
//         <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
//       ) : (
//         <div aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}>
//           <svg viewBox="0 0 200 200" className="absolute -right-10 top-1/2 h-[130%] w-auto -translate-y-1/2 opacity-30">
//             <circle cx="100" cy="100" r="95" fill="none" stroke="#C6A560" strokeWidth="1" />
//             <circle cx="100" cy="100" r="60" fill="none" stroke="#C6A560" strokeWidth=".8" />
//             <circle cx="100" cy="100" r="32" fill="#C6A560" fillOpacity=".55" />
//             <circle cx="114" cy="92" r="30" fill={from} />
//           </svg>
//         </div>
//       )}

//       {compact ? (
//         <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1B33]/90 via-[#0B1B33]/55 to-transparent px-4 pb-4 pt-12 text-[14px] font-semibold leading-snug text-[#F6F4EF]">
//           {title}
//         </p>
//       ) : (
//         <>
//           <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0B1B33]/85 via-[#0B1B33]/50 to-[#0B1B33]/10" />
//           <div className="relative flex h-full flex-col justify-center p-8 xl:p-12">
//             <h3 className="max-w-sm text-[28px] font-bold leading-tight text-[#F6F4EF] xl:text-[32px]">{title}</h3>
//             <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-[#F6F4EF] xl:text-[18px]">{text}</p>
//             <NavLink href={href} onClick={onNavigate}
//               className="mt-7 inline-block w-fit border-2 border-[#F6F4EF] px-10 py-3.5 text-[13px] font-bold uppercase tracking-wide text-[#F6F4EF] transition-colors hover:bg-[#F6F4EF] hover:text-[#0B1B33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33]">
//               {cta}
//             </NavLink>
//           </div>
//         </>
//       )}
//     </div>
//   )
// }

// /* ------------------------------- Announcement with GSAP crossfade ------------------------------- */
// function Announcement() {
//   const [i, setI] = useState(0)
//   const [paused, setPaused] = useState(false)
//   const n = announcements.length
//   const textRef = useRef(null)

//   useEffect(() => {
//     if (prefersReducedMotion()) { setPaused(true); return }
//   }, [])

//   useEffect(() => {
//     if (paused) return
//     const t = setInterval(() => setI((v) => (v + 1) % n), 6000)
//     return () => clearInterval(t)
//   }, [paused, n])

//   useLayoutEffect(() => {
//     if (!textRef.current || prefersReducedMotion()) return
//     gsap.fromTo(textRef.current, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
//   }, [i])

//   const a = announcements[i]
//   const arrow = `flex h-8 w-8 shrink-0 items-center justify-center text-[#C6A560] hover:text-[#F6F4EF] ${ring}`
//   return (
//     <div role="region" aria-roledescription="carousel" aria-label="Announcements"
//       className="bg-[#152A4D] text-[#F6F4EF]"
//       onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
//       onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
//       <div className="mx-auto flex min-h-[44px] max-w-7xl items-center gap-1 px-2 py-1.5 sm:px-4">
//         <button type="button" aria-label="Previous announcement" className={arrow} onClick={() => setI((i - 1 + n) % n)}>
//           <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2"><path d="M7 1 1.5 6 7 11z" fill="currentColor" /></svg>
//         </button>
//         <p ref={textRef} aria-live="polite" className="flex-1 text-center text-[12px] leading-snug sm:text-[13px]">
//           <span className="font-bold uppercase text-[#C6A560]">{a.label}</span>{' '}
//           {a.text}{' '}
//           <NavLink href={a.href} className="whitespace-nowrap font-semibold underline underline-offset-2 hover:text-[#C6A560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560]">
//             {a.link}
//           </NavLink>
//         </p>
//         <button type="button" aria-label="Next announcement" className={arrow} onClick={() => setI((i + 1) % n)}>
//           <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2"><path d="M1 1l5.5 5L1 11z" fill="currentColor" /></svg>
//         </button>
//       </div>
//     </div>
//   )
// }

// /* ------------------------------- Search band ------------------------------- */
// const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
// const addDays = (s, n) => { const d = new Date(`${s}T00:00:00`); d.setDate(d.getDate() + n); return iso(d) }
// const fmt = (s) => new Date(`${s}T00:00:00`)
//   .toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
//   .replace(/(\d+), (\d{4})/, '$1 $2')
// const fmtShort = (s) => new Date(`${s}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

// const box = 'rounded-sm border border-[#5F6B7A]/40 bg-white focus-within:ring-2 focus-within:ring-[#0B1B33]'

// function DateField({ label, value, min, onChange }) {
//   return (
//     <label className="relative flex h-12 min-w-0 flex-1 cursor-pointer flex-col justify-center px-3">
//       <span className="text-[10px] uppercase leading-none text-[#5F6B7A]">{label}</span>
//       <span className="mt-1 truncate text-[13px] font-semibold uppercase leading-none text-[#0B1B33]">{fmt(value)}</span>
//       <input type="date" value={value} min={min} aria-label={label}
//         onChange={(e) => e.target.value && onChange(e.target.value)}
//         onClick={(e) => { try { e.currentTarget.showPicker?.() } catch (_) {} }}
//         className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
//     </label>
//   )
// }

// function Stepper({ label, value, min, max, onChange }) {
//   const btn = `flex h-9 w-9 items-center justify-center rounded-full border border-[#0B1B33]/40 text-xl leading-none text-[#0B1B33] hover:bg-[#0B1B33] hover:text-[#F6F4EF] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#0B1B33] ${ringLight}`
//   return (
//     <div className="flex items-center justify-between py-2">
//       <span className="text-[15px] font-semibold text-[#0B1B33]">{label}</span>
//       <div className="flex items-center gap-3">
//         <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)} className={btn}>&minus;</button>
//         <span className="w-5 text-center text-[15px] font-semibold text-[#0B1B33]" aria-live="polite">{value}</span>
//         <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)} className={btn}>+</button>
//       </div>
//     </div>
//   )
// }

// function SearchBand({ onSearch, panelOpen, setPanelOpen }) {
//   const [dest, setDest] = useState('')
//   const [checkIn, setCheckIn] = useState(() => iso(new Date()))
//   const [checkOut, setCheckOut] = useState(() => addDays(iso(new Date()), 1))
//   const [rooms, setRooms] = useState(1)
//   const [guests, setGuests] = useState(1)
//   const [rate, setRate] = useState('')
//   const [guestOpen, setGuestOpen] = useState(false)
//   const guestRef = useRef(null)
//   const bandRef = useRef(null)
//   const formRef = useRef(null)

//   useEffect(() => {
//     const onDown = (e) => {
//       if (guestRef.current && !guestRef.current.contains(e.target)) setGuestOpen(false)
//       if (bandRef.current && !bandRef.current.contains(e.target)) setPanelOpen(false)
//     }
//     const onKey = (e) => { if (e.key === 'Escape') { setGuestOpen(false); setPanelOpen(false) } }
//     document.addEventListener('mousedown', onDown)
//     document.addEventListener('keydown', onKey)
//     return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey) }
//   }, [setPanelOpen])

//   // GSAP-driven mobile panel open
//   useEffect(() => {
//     if (!formRef.current) return
//     if (window.matchMedia('(min-width: 1024px)').matches) return
//     if (prefersReducedMotion()) return
//     if (panelOpen) {
//       gsap.fromTo(formRef.current, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.45, ease: 'power3.out' })
//     } else {
//       gsap.to(formRef.current, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in' })
//     }
//   }, [panelOpen])

//   const changeCheckIn = (v) => { setCheckIn(v); if (checkOut <= v) setCheckOut(addDays(v, 1)) }
//   const changeRooms = (v) => { setRooms(v); if (guests < v) setGuests(v) }

//   const submit = (e) => {
//     e.preventDefault()
//     setPanelOpen(false)
//     const params = { destination: dest.trim(), checkin: checkIn, checkout: checkOut, rooms, guests, rate }
//     if (onSearch) return onSearch(params)
//     const q = new URLSearchParams(Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null)))
//     window.location.assign(`/find-a-hotel?${q.toString()}`)
//   }

//   const guestLabel = `${rooms} ROOM${rooms > 1 ? 'S' : ''}, ${guests} GUEST${guests > 1 ? 'S' : ''}`
//   const summaryMain = dest.trim() || 'Where to?'
//   const summarySub = `${fmtShort(checkIn)} - ${fmtShort(checkOut)} · ${rooms} room${rooms > 1 ? 's' : ''} · ${guests} guest${guests > 1 ? 's' : ''}`

//   return (
//     <></>
//     // <section ref={bandRef} aria-label="Find a stay" className="relative z-10 border-b border-[#5F6B7A]/25 bg-[#F6F4EF]">
//     //   <div className="lg:hidden">
//     //     <button type="button" aria-expanded={panelOpen} aria-controls="search-panel" onClick={() => setPanelOpen(!panelOpen)}
//     //       className={`mx-auto flex h-14 w-full max-w-7xl items-center gap-3 px-4 text-left sm:px-6 ${ringLight}`}>
//     //       <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 text-[#5F6B7A]">
//     //         <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
//     //         <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
//     //       </svg>
//     //       <span className="min-w-0 flex-1">
//     //         <span className="block truncate text-[14px] font-semibold leading-tight text-[#0B1B33]">{summaryMain}</span>
//     //         <span className="block truncate text-[12px] leading-tight text-[#5F6B7A]">{summarySub}</span>
//     //       </span>
//     //       <span className="shrink-0 rounded-sm bg-[#C6A560] px-4 py-2 text-[12px] font-bold uppercase tracking-wide text-[#0B1B33]">
//     //         {panelOpen ? 'Close' : 'Search'}
//     //       </span>
//     //     </button>
//     //   </div>

//     //   <form ref={formRef} id="search-panel" onSubmit={submit} autoComplete="off" role="search"
//     //     className={`${panelOpen ? '' : 'hidden'} absolute inset-x-0 top-full overflow-hidden border-t border-[#5F6B7A]/25 bg-[#F6F4EF] shadow-[0_14px_28px_rgba(11,27,51,.25)] lg:static lg:block lg:!h-auto lg:!opacity-100 lg:overflow-visible lg:border-0 lg:shadow-none`}>
//     //     <div className="mx-auto grid max-h-[calc(100svh-140px)] max-w-7xl grid-cols-2 gap-2 overflow-y-auto px-4 py-4 sm:gap-3 sm:px-6 lg:flex lg:items-stretch lg:px-8 lg:py-3">
//     //       <label className={`${box} col-span-2 flex h-12 min-w-0 items-center gap-3 px-3 lg:flex-[2.3]`}>
//     //         <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 text-[#5F6B7A]">
//     //           <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
//     //           <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="1.6" fill="none" />
//     //         </svg>
//     //         <span className="sr-only">Destination</span>
//     //         <input type="text" value={dest} onChange={(e) => setDest(e.target.value)} placeholder="Enter destination"
//     //           className="w-full min-w-0 bg-transparent text-[14px] text-[#0B1B33] placeholder:text-[#5F6B7A] focus:outline-none" />
//     //       </label>

//     //       <div className={`${box} col-span-2 flex divide-x divide-[#5F6B7A]/40 lg:flex-[2]`}>
//     //         <DateField label="Check in" value={checkIn} min={iso(new Date())} onChange={changeCheckIn} />
//     //         <DateField label="Check out" value={checkOut} min={addDays(checkIn, 1)} onChange={setCheckOut} />
//     //       </div>

//     //       <div ref={guestRef} className="relative col-span-2 sm:col-span-1 lg:flex-[1.4]">
//     //         <button type="button" aria-haspopup="dialog" aria-expanded={guestOpen} onClick={() => setGuestOpen(!guestOpen)}
//     //           className={`${box} flex h-12 w-full items-center justify-between gap-2 px-3 text-left ${ringLight}`}>
//     //           <span className="truncate text-[13px] font-semibold text-[#0B1B33]">{guestLabel}</span>
//     //           <span className="text-[#5F6B7A]"><Caret open={guestOpen} /></span>
//     //         </button>
//     //         {guestOpen && (
//     //           <div role="dialog" aria-label="Rooms and guests"
//     //             className="mt-2 w-full min-w-[260px] rounded-xl border border-[#5F6B7A]/25 bg-[#F6F4EF] p-4 lg:absolute lg:left-0 lg:top-full lg:z-20 lg:border-0 lg:shadow-[0_12px_32px_rgba(11,27,51,.25)]">
//     //             <Stepper label="Rooms" value={rooms} min={1} max={9} onChange={changeRooms} />
//     //             <Stepper label="Guests" value={guests} min={rooms} max={20} onChange={setGuests} />
//     //             <button type="button" onClick={() => setGuestOpen(false)}
//     //               className={`mt-3 w-full rounded-md bg-[#C6A560] px-5 py-2.5 text-sm font-bold uppercase text-[#0B1B33] hover:bg-[#A8842F] ${ringLight}`}>
//     //               Done
//     //             </button>
//     //           </div>
//     //         )}
//     //       </div>

//     //       <label className={`${box} relative col-span-2 flex h-12 items-center sm:col-span-1 lg:flex-[1.2]`}>
//     //         <span className="sr-only">Special rates</span>
//     //         <select value={rate} onChange={(e) => setRate(e.target.value)}
//     //           className="h-full w-full cursor-pointer appearance-none bg-transparent px-3 pr-9 text-[13px] font-semibold uppercase text-[#0B1B33] focus:outline-none">
//     //           <option value="">Special rates</option>
//     //           <option value="circle">Moonlit Circle member rate</option>
//     //         </select>
//     //         <span className="pointer-events-none absolute right-3 text-[#5F6B7A]"><Caret /></span>
//     //       </label>

//     //       <button type="submit"
//     //         className={`col-span-2 h-12 rounded-sm bg-[#C6A560] px-8 text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF] lg:w-40 ${ringLight}`}>
//     //         Search
//     //       </button>
//     //     </div>
//     //   </form>
//     // </section>
//   )
// }

// /* ------------------------------- Dropdown panel with GSAP ------------------------------- */
// function DropdownPanel({ menu, onNavigate }) {
//   const panelRef = useRef(null)

//   useLayoutEffect(() => {
//     if (!panelRef.current) return
//     if (prefersReducedMotion()) return
//     const el = panelRef.current
//     const items = el.querySelectorAll('[data-menu-item]')
//     const image = el.querySelector('[data-menu-image]')

//     const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
//     tl.fromTo(el, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35 })
//     if (items.length) tl.fromTo(items, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.035 }, '-=0.2')
//     if (image) tl.fromTo(image, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.5 }, '-=0.35')
//     return () => { tl.kill() }
//   }, [])

//   return (
//     <div id={`panel-${menu.id}`} ref={panelRef} className="pointer-events-none absolute inset-x-0 top-full px-4 lg:px-6">
//       <div className={`pointer-events-auto mx-auto overflow-hidden bg-[#F6F4EF] shadow-[0_14px_32px_rgba(0,0,0,.35)] ${menu.kind === 'brands' ? 'max-w-[900px]' : 'flex max-w-[1240px]'}`}>
//         <div className={menu.kind === 'brands' ? 'w-full p-5 xl:p-8' : 'w-[36%] shrink-0 p-5 xl:p-8'}>
//           {menu.kind === 'brands'
//             ? <BrandGrid items={menu.items} onNavigate={onNavigate} className="grid grid-cols-2 gap-2 sm:grid-cols-3" />
//             : <ItemList items={menu.items} footer={menu.footer} onNavigate={onNavigate} />}
//         </div>
//         {menu.kind !== 'brands' && (
//           <MenuImage {...menu.image} onNavigate={onNavigate} className="min-h-[380px] flex-1 xl:min-h-[460px]" />
//         )}
//       </div>
//     </div>
//   )
// }

// /* ------------------------------- Main Navbar ------------------------------- */
// export default function Navbar({ onSearch }) {
//   const [open, setOpen] = useState(null)
//   const [drawer, setDrawer] = useState(false)       // the full-screen menu is on the page
//   const [drawerIn, setDrawerIn] = useState(false)   // it has slid in
//   const [drawerSection, setDrawerSection] = useState(null)
//   const [barHidden, setBarHidden] = useState(false)
//   const [searchOpen, setSearchOpen] = useState(false)
//   const barRef = useRef(null)
//   const closeBtn = useRef(null)
//   const timer = useRef(null)
//   const searchOpenRef = useRef(false)
//   const drawerRef = useRef(null)
//   const drawerContentRef = useRef(null)
//   const closingRef = useRef(false)

//   const openDrawer = () => { closingRef.current = false; setDrawer(true) }

//   /* One close function for every way of closing (X, Escape, a link, Book now): it always slides out first. */
//   const closeDrawer = () => {
//     if (closingRef.current) return
//     closingRef.current = true
//     setDrawerIn(false)
//     if (!drawerRef.current || prefersReducedMotion()) { setDrawer(false); return }
//     gsap.to(drawerRef.current, { xPercent: 100, duration: 0.38, ease: 'power3.in', onComplete: () => setDrawer(false) })
//   }
//   const bookNow = () => { setSearchOpen(true); setBarHidden(false); closeDrawer() }

//   useEffect(() => { searchOpenRef.current = searchOpen }, [searchOpen])

//   useEffect(() => {
//     const onDown = (e) => { if (barRef.current && !barRef.current.contains(e.target)) setOpen(null) }
//     const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); closeDrawer() } }
//     document.addEventListener('mousedown', onDown)
//     document.addEventListener('keydown', onKey)
//     return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey) }
//   }, [])

//   // hide the main bar when scrolling down, show it again when scrolling up
//   useEffect(() => {
//     let lastY = window.scrollY
//     let ticking = false
//     const update = () => {
//       ticking = false
//       const y = Math.max(0, window.scrollY)
//       const dy = y - lastY
//       if (searchOpenRef.current) { lastY = y; return }
//       if (y < 80) { setBarHidden(false); lastY = y; return }
//       if (dy > 8) { setBarHidden(true); setOpen(null); lastY = y }
//       else if (dy < -8) { setBarHidden(false); lastY = y }
//     }
//     const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
//     window.addEventListener('scroll', onScroll, { passive: true })
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   useEffect(() => {
//     document.body.style.overflow = drawer ? 'hidden' : ''
//     return () => { document.body.style.overflow = '' }
//   }, [drawer])

//   // slide the full-screen menu in with GSAP
//   useLayoutEffect(() => {
//     if (!drawer || !drawerRef.current) return
//     if (prefersReducedMotion()) {
//       gsap.set(drawerRef.current, { xPercent: 0, opacity: 1 })
//       setDrawerIn(true)
//       closeBtn.current?.focus()
//       return
//     }
//     const ctx = gsap.context(() => {
//       gsap.set(drawerRef.current, { xPercent: 100 })
//       const tl = gsap.timeline({ onStart: () => setDrawerIn(true), onComplete: () => closeBtn.current?.focus() })
//       tl.to(drawerRef.current, { xPercent: 0, duration: 0.5, ease: 'power3.out' })
//       if (drawerContentRef.current) {
//         const items = drawerContentRef.current.querySelectorAll('[data-drawer-item]')
//         if (items.length) tl.fromTo(items, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' }, '-=0.25')
//       }
//     }, drawerRef)
//     return () => ctx.revert()
//   }, [drawer])

//   // close the menu if the window grows to laptop size
//   useEffect(() => {
//     const mq = window.matchMedia('(min-width: 1024px)')
//     const on = () => { if (mq.matches) { closingRef.current = false; setDrawerIn(false); setDrawer(false) } }
//     mq.addEventListener('change', on)
//     return () => mq.removeEventListener('change', on)
//   }, [])

//   const hoverOpen = (id) => { clearTimeout(timer.current); setOpen(id) }
//   const hoverClose = () => { timer.current = setTimeout(() => setOpen(null), 140) }
//   const closeAll = () => { setOpen(null); closeDrawer() }

//   /* smaller text and spacing on laptops (1024 to 1279), so five menu items and the Moonlit Circle logo fit */
//   const topBtn = (active) =>
//     `flex h-[72px] items-center gap-1.5 px-2.5 text-[12px] font-semibold uppercase tracking-wide hover:text-[#C6A560] xl:px-4 xl:text-[13px] ${active ? 'text-[#C6A560]' : 'text-[#F6F4EF]'} ${ring}`

//   return (
//     <>
//       {/* <Announcement /> */}

//       <div
//         className={`sticky z-50 transition-[top] duration-300 ease-out motion-reduce:transition-none ${barHidden ? '-top-[60px] md:-top-[78px]' : 'top-0'}`}
//         onFocus={() => setBarHidden(false)}
//       >
//         <header className="relative z-20 bg-[#0B1B33] text-[#F6F4EF]" ref={barRef}>
//           <nav aria-label="Main" className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-3 px-4 md:h-[78px] lg:gap-4 lg:px-6">
//             <NavLink href="/" aria-label="Moonlit Hotels & Resorts home" className={`shrink-0 rounded-sm ${ring}`}>
//               <img src={LOGO} alt="Moonlit Hotels & Resorts" className="h-10 w-auto md:h-[72px]" />
//             </NavLink>

//             {/* menu: laptop and desktop only */}
//             <ul className="hidden items-center lg:flex">
//               {menus.map((m) => (
//                 <li key={m.id} onMouseEnter={() => hoverOpen(m.id)} onMouseLeave={hoverClose}>
//                   <button type="button" aria-expanded={open === m.id} aria-controls={`panel-${m.id}`}
//                     onClick={() => setOpen(open === m.id ? null : m.id)} className={topBtn(open === m.id)}>
//                     {m.label}<Caret open={open === m.id} />
//                   </button>
//                   {open === m.id && <DropdownPanel menu={m} onNavigate={closeAll} />}
//                 </li>
//               ))}
//             </ul>

//             {/* right side: Moonlit Circle loyalty program, and the hamburger on tablet and phone */}
//             <div className="flex items-center gap-2 sm:gap-4">
//               <CircleBadge />
//               <button type="button" aria-label="Open menu" aria-expanded={drawerIn} onClick={openDrawer}
//                 className={`rounded-md p-2 text-[#F6F4EF] hover:text-[#C6A560] lg:hidden ${ring}`}>
//                 <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
//                   <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.8" fill="none" />
//                 </svg>
//               </button>
//             </div>
//           </nav>
//         </header>

//         <SearchBand onSearch={onSearch} panelOpen={searchOpen} setPanelOpen={setSearchOpen} />
//       </div>

//       {/* full-screen menu (phone and tablet) */}
//       {drawer && (
//         <div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menu"
//           className="fixed inset-0 z-[60] flex flex-col bg-[#0B1B33] text-[#F6F4EF] lg:hidden">
//           <div className="flex h-[60px] shrink-0 items-center justify-between px-4 sm:px-8 md:h-[78px]">
//             <NavLink href="/" onClick={closeAll} aria-label="Moonlit Hotels & Resorts home" className={`rounded-sm ${ring}`}>
//               <img src={LOGO} alt="Moonlit Hotels & Resorts" className="h-10 w-auto md:h-[72px]" />
//             </NavLink>
//             <button type="button" ref={closeBtn} aria-label="Close menu" onClick={closeDrawer}
//               className={`rounded-md p-2 transition-transform duration-300 hover:rotate-90 hover:text-[#C6A560] motion-reduce:transition-none ${ring}`}>
//               <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
//                 <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" fill="none" />
//               </svg>
//             </button>
//           </div>

//           <div ref={drawerContentRef} className="flex min-h-0 flex-1 flex-col">
//             <ul className="min-h-0 flex-1 overflow-y-auto px-4 pb-4 sm:px-8">
//               {menus.map((m) => (
//                 <li key={m.id} data-drawer-item className="border-t border-[#F6F4EF]/15">
//                   <button type="button" aria-expanded={drawerSection === m.id}
//                     onClick={() => setDrawerSection(drawerSection === m.id ? null : m.id)}
//                     className={`flex w-full items-center justify-between py-4 text-left text-[16px] font-semibold uppercase tracking-wide hover:text-[#C6A560] sm:py-5 sm:text-[18px] ${drawerSection === m.id ? 'text-[#C6A560]' : ''} ${ring}`}>
//                     {m.label}<Caret open={drawerSection === m.id} />
//                   </button>
//                   {drawerSection === m.id && (
//                     <div className="mb-3 rounded-xl bg-[#F6F4EF] p-2 sm:flex sm:gap-3 sm:p-3">
//                       <div className="sm:min-w-0 sm:flex-1">
//                         {m.kind === 'brands'
//                           ? <BrandGrid items={m.items} footer={m.footer} onNavigate={closeAll} className="grid gap-1 sm:grid-cols-2" />
//                           : <ItemList items={m.items} footer={m.footer} onNavigate={closeAll} />}
//                       </div>
//                       {m.kind === 'list' && <MenuImage {...m.image} compact className="hidden min-h-[200px] sm:block sm:w-44 md:w-56" />}
//                     </div>
//                   )}
//                 </li>
//               ))}
//             </ul>

//             {/* Moonlit Circle loyalty program */}
//             <NavLink
//               href={LOYALTY_HREF}
//               onClick={(e) => {
//                 e.preventDefault()
//                 closeAll()
//                 // wait for the menu to slide out and unlock the page, then scroll
//                 setTimeout(() => scrollToSection(LOYALTY_HREF), 450)
//               }}
//               data-drawer-item
//               className={`group mx-4 mb-3 flex shrink-0 items-center gap-4 rounded-xl border border-[#C6A560]/50 p-4 transition-colors hover:bg-[#152A4D] sm:mx-8 ${ring}`}>
//               <CircleEmblem className="h-12 w-12 shrink-0 transition-transform duration-500 group-hover:rotate-[20deg] motion-reduce:transition-none" />
//               <span className="min-w-0 flex-1">
//                 <span className="block font-serif text-[20px] leading-tight text-[#C6A560]">Moonlit Circle</span>
//                 <span className="mt-0.5 block text-[13px] leading-snug text-[#F6F4EF]/75">Join free, stay and earn, and rise through the moon phases.</span>
//               </span>
//               <svg viewBox="0 0 8 12" aria-hidden="true" className="h-3 w-2 shrink-0 text-[#C6A560]"><path d="M1 1l5.5 5L1 11z" fill="currentColor" /></svg>
//             </NavLink>

//             <div data-drawer-item className="shrink-0 space-y-3 border-t border-[#F6F4EF]/15 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-8">
//               <button type="button" onClick={bookNow}
//                 className={`flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#C6A560] px-6 text-[13px] font-bold uppercase tracking-wide text-[#0B1B33] transition-colors hover:bg-[#A8842F] ${ring}`}>
//                 <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
//                   <rect x="3.5" y="5" width="17" height="15.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
//                   <path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
//                 </svg>
//                 Book now
//               </button>
//               <NavLink href="/contact-us" onClick={closeAll}
//                 className={`block rounded-sm border-2 border-[#F6F4EF]/40 px-6 py-3 text-center text-[13px] font-bold uppercase tracking-wide text-[#F6F4EF] transition-colors hover:border-[#C6A560] hover:text-[#C6A560] ${ring}`}>
//                 Contact Us
//               </NavLink>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   )
// }