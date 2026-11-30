/*
  Optional fonts to match the design: Cormorant Garamond (serif) and Montserrat (sans),
  set as `serif` and `sans` in your Tailwind config.
*/

const features = [
  { title: 'Brand', text: 'Identity, logo files, guidelines' },
  { title: 'Standards', text: 'Written SOPs for every department' },
  { title: 'Training', text: 'The Moonlit Academy for your team' },
  { title: 'Reach', text: 'Moonlit website, distribution and loyalty' },
]

const steps = [
  'Enquiry',
  'Property review',
  'Proposal',
  'Agreement',
  'Plan',
  'Training & systems',
  'Opening & audits',
]

const focus =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A560] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B33]'

function Sparkle({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 0c.8 6.2 5.8 11.2 12 12-6.2.8-11.2 5.8-12 12-.8-6.2-5.8-11.2-12-12C6.2 11.2 11.2 6.2 12 0z" fill="currentColor" />
    </svg>
  )
}

export default function DevelopWithUs() {
  return (
    <section aria-labelledby="develop-heading" className="bg-[#0B1B33] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        {/* eyebrow + heading */}
        <p className="flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6A560] sm:text-[11px]">
          <Sparkle className="h-3 w-3" />
          Develop with us
        </p>
        <h2
          id="develop-heading"
          className="mt-3 font-serif text-3xl font-bold leading-tight text-[#F6F4EF] sm:text-4xl lg:text-5xl"
        >
          Bring a Moonlit brand to your hotel.
        </h2>

        {/* intro + features */}
        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-2 lg:items-center lg:gap-12">
          <p className="max-w-xl font-sans text-[15px] leading-relaxed text-[#F6F4EF]/85 sm:text-base lg:text-[17px]">
            You own a hotel or resort and want a stronger name, better systems and a loyal guest base,
            while keeping the hotel in your own hands. You operate; we give you the brand, the standards
            and the support to perform. We start with Moonlit Select, Inn and Hearth, with Grand and
            Sanctuary by approval.
          </p>

          <dl className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-x-6 sm:gap-y-5">
            {features.map((f) => (
              <div key={f.title} className="border-l-2 border-[#C6A560] py-1 pl-4">
                <dt className="font-serif text-xl font-bold text-[#F6E7C1] sm:text-[22px]">{f.title}</dt>
                <dd className="mt-1 font-sans text-sm leading-snug text-[#F6F4EF] sm:text-[15px]">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* process steps */}
        <ol className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-5 lg:mt-12 lg:grid-cols-7">
          {steps.map((s, i) => (
            <li key={s} className="border-t-2 border-[#C6A560] pt-3">
              <span className="block font-serif text-lg leading-none text-[#C6A560] sm:text-xl">{i + 1}</span>
              <span className="mt-1.5 block font-sans text-[13px] leading-snug text-[#F6F4EF] sm:text-sm">{s}</span>
            </li>
          ))}
        </ol>

        {/* CTA */}
        <a
          href="/contact-us"
          className={`mt-10 flex w-full items-center justify-center rounded-sm bg-[#C6A560] px-6 py-4 text-center font-sans text-[12px] font-bold uppercase tracking-[0.16em] text-[#0B1B33] transition-colors hover:bg-[#A8842F] sm:inline-flex sm:w-auto sm:px-9 sm:text-[13px] ${focus}`}
        >
          Start your franchise conversation
        </a>
      </div>
    </section>
  )
}