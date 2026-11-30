import { useId, useState } from 'react'

const TABS = [
  { id: 'stay', label: 'Book a stay' },
  {
    id: 'own',
    label: 'I own a hotel',
    href: '/contact-us',
    title: 'Hotel owners',
    description:
      'Management, asset management, consulting and conversion for operating hotels: protect your asset and grow its performance.',
    cta: 'Start the Conversation',
  },
  {
    id: 'site',
    label: 'I have a site',
    href: '/contact-us',
    title: 'Land and development',
    description:
      'From concept and feasibility to opening day: one team for planning, design coordination and pre-opening.',
    cta: 'Start the Conversation',
  },
  {
    id: 'franchise',
    label: 'I want to franchise',
    href: '/contact-us',
    title: 'Franchise Moonlit',
    description:
      'Operate your hotel under a Moonlit brand, with our standards, training, distribution and audits.',
    cta: 'Start the Conversation',
  },
]

// Replace with your real data
const HOTELS = ['Moonlit Pokhara', 'Moonlit Kathmandu', 'Moonlit Chitwan']
const BRANDS = ['Moonlit Resorts', 'Moonlit Hotels']
const CITIES = ['Pokhara', 'Kathmandu', 'Chitwan']

const labelCls =
  'mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.1em] text-[#9AA7BD]'

const fieldCls =
  'h-[56px] w-full rounded-sm border border-[#2A3F66] bg-[#0F1D38] px-4 text-[17px] text-[#E8ECF3] ' +
  'outline-none transition-colors focus:border-[#C6A560] focus-visible:ring-2 focus-visible:ring-[#C6A560]/40 ' +
  '[color-scheme:dark]'

function Field({ label, children, className = '' }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      {children(id)}
    </div>
  )
}

function Select({ id, name, placeholder, options }) {
  return (
    <select id={id} name={name} defaultValue="" className={fieldCls}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}

export default function BookingBar() {
  const [active, setActive] = useState('stay')

  return (
    <section
      aria-label="Booking and enquiries"
      className="border-t-[3px] border-[#C6A560] bg-[#12213F] font-sans"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="What would you like to do?"
          className="grid grid-cols-2 border-b border-[#2A3F66] lg:grid-cols-4"
        >
          {TABS.map((t) => {
            const isActive = active === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(t.id)}
                className={
                  'relative px-4 py-5 text-center text-[13px] font-bold uppercase tracking-[0.12em] transition-colors ' +
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A560] ' +
                  (isActive ? 'text-[#F1E3BD]' : 'text-[#9AA7BD] hover:text-[#E8ECF3]')
                }
              >
                {t.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-px h-[3px] bg-[#C6A560]" />
                )}
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div role="tabpanel" className="px-4 py-6 sm:px-8 lg:px-10 lg:py-8">
          {active === 'stay' ? (
            <form
              action="/book"
              method="get"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.1fr_1.1fr_1.3fr_1.3fr_1fr_auto] lg:items-end"
            >
              <Field label="Hotel">
                {(id) => <Select id={id} name="hotel" placeholder="All hotels" options={HOTELS} />}
              </Field>
              <Field label="Brand">
                {(id) => <Select id={id} name="brand" placeholder="All brands" options={BRANDS} />}
              </Field>
              <Field label="City">
                {(id) => <Select id={id} name="city" placeholder="All cities" options={CITIES} />}
              </Field>
              <Field label="Check-in">
                {(id) => <input id={id} type="date" name="checkin" className={fieldCls} />}
              </Field>
              <Field label="Check-out">
                {(id) => <input id={id} type="date" name="checkout" className={fieldCls} />}
              </Field>
              <Field label="Guests">
                {(id) => (
                  <select id={id} name="guests" defaultValue="1" className={fieldCls}>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
              <button
                type="submit"
                className="h-[56px] rounded-sm bg-[#C6A560] px-8 text-[14px] font-bold uppercase tracking-[0.14em] text-[#0B1B33] transition-colors hover:bg-[#D8B976] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1E3BD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12213F] sm:col-span-2 lg:col-span-1"
              >
                Search
              </button>
            </form>
          ) : (
            (() => {
              const tab = TABS.find((t) => t.id === active)
              return (
                <div
                  key={tab.id}
                  className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="max-w-2xl">
                   
                    <h4 className="mt-1.5 text-[20px] leading-relaxed text-[#C9D2E3]">
                      {tab.description}
                    </h4>
                  </div>
                  <a
                    href={tab.href}
                    className="inline-block shrink-0 rounded-sm bg-[#C6A560] px-8 py-4 text-[14px] font-bold uppercase tracking-[0.14em] text-[#0B1B33] transition-colors hover:bg-[#D8B976] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1E3BD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12213F]"
                  >
                    {tab.cta}
                  </a>
                </div>
              )
            })()
          )}
        </div>
      </div>
    </section>
  )
}