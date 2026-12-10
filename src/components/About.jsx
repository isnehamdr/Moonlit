import React from 'react';

const specialisms = [
  'Hotel operations',
  'Brand management',
  'Franchise development',
  'Asset management',
  'Hospitality consulting',
];

const pillars = [
  {
    id: 'vision',
    title: 'Our Vision',
    text: 'To be Nepal’s most trusted hotel management and franchise company, creating hospitality brands that deliver lasting value for owners, guests, employees and communities.',
    icon: (
      <>
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    id: 'mission',
    title: 'Our Mission',
    text: 'To manage and franchise outstanding hotels and resorts through international best practices, operational excellence and sustainable strategies that maximize asset value and guest satisfaction.',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.2" />
      </>
    ),
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-[#F6F4EF]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Intro + key facts */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="text-[28px] font-bold leading-tight text-[#0B1B33] sm:text-[34px] lg:text-[40px]"
            >
              About Us
            </h2>
            <div aria-hidden="true" className="mt-3 h-0.5 w-12 bg-[#C6A560]" />

            <p className="mt-5 max-w-xl text-[17px] font-semibold leading-snug text-[#0B1B33] sm:text-[20px]">
              A Nepal-based hospitality management company.
            </p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#5F6B7A] sm:text-[16px] sm:leading-[1.7]">
              Founded by award-winning professionals with over 50 years of combined leadership experience, we
              partner with owners, investors and developers to turn hospitality assets into profitable,
              sustainable and internationally competitive businesses, from concept to long-term operational
              excellence.
            </p>

            <a
              href="/about"
              className="mt-6 inline-block w-full border-2 border-[#A8842F] bg-[#C6A560] px-6 py-3 text-center text-[14px] font-bold text-[#0B1B33] transition-colors hover:bg-[#D4B574] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF] sm:w-auto"
            >
              More about Moonlit
            </a>
          </div>

          <aside
            aria-label="Our expertise"
            className="border-t-4 border-[#C6A560] bg-white p-5 shadow-[0_6px_20px_rgba(11,27,51,.07)] sm:p-6 lg:col-span-5"
          >
            <p className="text-[30px] font-bold leading-none text-[#0B1B33] sm:text-[36px]">50+ years</p>
            <p className="mt-1.5 text-[13px] leading-snug text-[#5F6B7A] sm:text-[14px]">
              of combined national and international experience
            </p>
            <ul className="mt-4 divide-y divide-[#5F6B7A]/20">
              {specialisms.map((s) => (
                <li key={s} className="py-2 text-[14px] leading-snug text-[#0B1B33] sm:text-[15px]">
                  {s}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* Vision and mission */}
        <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 md:gap-6">
          {pillars.map((p) => (
            <article
              key={p.id}
              aria-labelledby={`${p.id}-title`}
              className="flex gap-4 border-t-4 border-[#C6A560] bg-[#152A4D] p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1B33] text-[#C6A560]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {p.icon}
                </svg>
              </span>
              <div>
                <h3 id={`${p.id}-title`} className="text-[18px] font-bold leading-tight text-[#F6F4EF] sm:text-[20px]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#F6F4EF]/80 sm:text-[15px]">{p.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}