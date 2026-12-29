import Image from "next/image";
import Link from "next/link";

const leaders = [
  {
    name: "Mr. Kiran B. Antre",
    role: "Founder & Director",
    company: "Dhruv Agritechnologies Pvt. Ltd.",
    image: "/media/company/kiran-b-antre.jpg",
    linkedin: "https://www.linkedin.com/in/kiran-antre-785ab933/",
  },
  {
    name: "Mr. Vaibhav Pund",
    role: "Founder & Director",
    company: "Dhruv Agritechnologies Pvt. Ltd.",
    image: "/media/company/vaibhav-pund.png",
    linkedin: "https://www.linkedin.com/in/vaibhav-pund-80b31133/",
  },
];

const milestones = [
  {
    year: "2011",
    label: "The Beginning",
    title: "A Foundation Built Around Farmer Education",
    body: "Dhruv Agritechnologies was established in Nashik by agriculture graduates Kiran B. Antre and Vaibhav V. Pund with a shared vision of making agricultural knowledge more accessible to the farming community.",
    stats: [
      { value: "02", label: "Employees" },
      { value: "200", label: "Sq. ft. office" },
    ],
  },
  {
    year: "After 3 financial years",
    label: "Expanding Our Reach",
    title: "Creating Space for Growth",
    body: "As operations expanded, the company moved from its initial 200 sq. ft. office to a significantly larger 1,600 sq. ft. rented facility, supporting the next stage of business development and customer service.",
    stats: [{ value: "1,600", label: "Sq. ft. rented premises" }],
  },
  {
    year: "2016",
    label: "A New Chapter",
    title: "Formation of Dhruv Agritechnologies Pvt. Ltd.",
    body: "In 2016, Dhruv Agritechnologies was incorporated as a private limited company, marking an important milestone in its evolution and strengthening its capabilities in manufacturing, operations and agricultural solutions.",
    stats: [
      { value: "20,000", label: "Sq. ft. office and manufacturing unit" },
      { value: "100+", label: "Team members" },
    ],
  },
  {
    year: "2024",
    label: "Global Engagement",
    title: "Participating on the International Stage",
    body: "Dhruv Agritechnologies participated in Bio-Stimulants Europe 2024, strengthening global connections and broadening perspectives on agricultural innovation.",
    image: "/media/company/biostimulants-europe-2024.webp",
    imageAlt: "Dhruv delegation at Bio-Stimulants Europe 2024",
    imageCaption: "Dhruv delegation · Bio-Stimulants Europe 2024",
  },
  {
    year: "2025",
    label: "Global Engagement & Innovation",
    title: "Advancing Agricultural Innovation on the Global Stage",
    body: "At PMFAI–ICSCE Dubai 2025, Dhruv contributed to international dialogue on residue-free integrated nutrition management, with Founder & Director Kiran B. Antre representing the organisation on the IMMA panel. At Bio-Agri Next 2025 in Ahmedabad, he shared insights on smart innovations in chelated micronutrient formulations, highlighting Dhruv’s CBP and STMP chelation technologies and the Neofert, Parafert and Verrafert portfolios.",
    images: [
      {
        src: "/media/company/journey-pmfai-dubai-2025.png",
        alt: "Panel discussion at PMFAI–ICSCE Dubai on 21–22 January 2025",
        caption: "21–22 January 2025 · Le Méridien Hotel & Conference Centre, Dubai",
      },
      {
        src: "/media/company/journey-bio-agri-next-2025.png",
        alt: "Dhruv Agritechnologies presentation at Bio-Agri Next 2025 in Ahmedabad",
        caption: "July 2025 · Hyatt Regency, Ahmedabad",
      },
    ],
  },
  {
    year: "2026",
    label: "Industry Leadership & Collaboration",
    title: "Beyond Limits: Shaping the Future of Agriculture",
    body: "Dhruv Agritechnologies participated in BRAND R.COMM 2026 in New Delhi, celebrating agricultural leadership, strengthening industry connections and marking the launch of the third edition of The Snail Show Coffee Table Book, themed Beyond Limits: Leaders, Legacies, The Future of Agriculture.",
    image: "/media/company/brc-2026/book-launch.jpg",
    imageAlt: "The Snail Show Coffee Table Book launch at BRAND R.COMM 2026",
    imageCaption: "4 December 2026 · New Delhi",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AboutUs() {
  return (
    <div className="bg-[var(--cream)] pt-24">
      <section className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-[1600px]">
          <nav aria-label="Breadcrumb" className="text-sm text-[#5a6f61]">
            <Link href="/" className="transition-colors hover:text-[var(--deep)]">Home</Link>
            <span className="mx-2 text-[#8a9a8e]">/</span>
            <span className="text-[var(--deep)]">About Dhruv</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="reveal">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Our company</p>
              <h1 className="mt-5 max-w-[980px] font-heading text-[clamp(2.6rem,6.2vw,5.8rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
                About <span className="brand-gradient-text">Dhruv Agritechnologies</span>
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#355445]">
                From our beginnings in Nashik, Dhruv Agritechnologies has grown around a clear purpose:
                sharing agricultural knowledge and developing solutions for the farming community.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="/documents/dhruv-agritechnologies-company-brochure.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Download company profile <ArrowIcon />
                </a>
                <a
                  href="#our-facilities"
                  className="inline-flex items-center gap-3 rounded-full border border-[#0e3b2a]/20 bg-white/70 px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Explore our facilities <ArrowIcon />
                </a>
              </div>
            </div>
            <div className="reveal relative overflow-hidden rounded-[36px] shadow-[0_24px_70px_rgba(14,59,42,0.12)]">
              <Image
                src="/media/company/neofert-facility-2023.jpg"
                alt="Production equipment at Dhruv's manufacturing facility"
                width={1400}
                height={980}
                priority
                className="h-full min-h-[320px] w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0b2a1d]/70 to-transparent px-6 py-6 text-white">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-white/80">Dhruv Agritechnologies</p>
                <p className="mt-1 text-lg font-medium">Nashik · Maharashtra</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            <div className="reveal lg:sticky lg:top-28 lg:self-start">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Our leadership</p>
              <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
                Leadership rooted in vision.{" "}
                <span className="brand-gradient-text">Progress driven by purpose.</span>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#355445]">
                Our founders’ commitment to agricultural innovation and sustainable growth continues to shape
                Dhruv Agritechnologies’ journey, strengthening our focus on advancing crop solutions and
                creating lasting value for the farming community.
              </p>
              <div className="mt-10 flex items-center gap-4 text-xs font-bold tracking-[0.2em] text-[var(--mid)] uppercase">
                <span>Founders</span>
                <span className="h-px w-14 bg-[var(--mid)]/40" />
                <span className="tabular-nums">01 — 02</span>
              </div>
            </div>

            <div className="reveal border-t border-[var(--deep)]/10">
              {leaders.map((leader, index) => (
                <article
                  key={leader.name}
                  className="group grid grid-cols-[84px_minmax(0,1fr)] gap-x-4 gap-y-4 border-b border-[var(--deep)]/10 py-7 transition-colors duration-300 hover:bg-[var(--cream)]/70 focus-within:bg-[var(--cream)]/70 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-x-7 md:grid-cols-[112px_minmax(0,1fr)_auto] md:items-center md:gap-x-8 md:py-8"
                >
                  <div className="relative h-[100px] w-[84px] overflow-hidden rounded-[18px] bg-[var(--mint)] sm:h-[126px] sm:w-[104px] md:h-[132px] md:w-[112px]">
                    <Image
                      src={leader.image}
                      alt={`Portrait of ${leader.name}`}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-within:scale-100"
                      sizes="(max-width: 640px) 84px, (max-width: 768px) 104px, 112px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-[0.2em] text-[var(--mid)] uppercase tabular-nums">
                      Founder {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-heading text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[var(--ink)]">
                      {leader.name}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-[var(--deep)]">{leader.role}</p>
                    <p className="mt-1 text-sm text-[#5a6f61]">{leader.company}</p>
                  </div>
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${leader.name}'s LinkedIn profile`}
                    className="col-start-2 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--deep)] transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)] md:col-start-auto md:justify-self-end"
                  >
                    <span className="border-b border-[var(--mid)]/40 pb-1 transition-colors duration-300 group-hover:border-[var(--mid)]">
                      LinkedIn
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1 group-focus-within:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-focus-within:translate-x-0">
                      <ArrowIcon />
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf2] px-6 py-12">
        <div className="reveal mx-auto grid max-w-[1184px] grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative overflow-hidden rounded-[20px] aspect-[3/2] md:col-span-3 lg:col-span-2 lg:aspect-auto lg:h-[500px]">
            <Image
              src="/media/company/dhruv-office-team.jpeg"
              alt="The Dhruv Agritechnologies office team gathered outside the company building"
              fill
              className="object-cover object-[50%_65%]"
              sizes="(max-width: 1024px) 100vw, 760px"
            />
          </div>
          <div className="flex flex-col justify-between rounded-[20px] bg-[#0f2a1d] p-10 md:col-span-3 lg:col-span-1 lg:h-[500px]">
            <h2 className="font-heading text-[42px] font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              Meet our team. The people behind Dhruv.
            </h2>
            <p className="mt-8 text-[16px] leading-[1.65] text-[#d5e5da]">
              Our office team brings together the people, expertise, and shared commitment that support
              Dhruv Agritechnologies’ day-to-day operations and organisational goals. Working together
              across functions, our team contributes to our continued journey in agricultural technology.
            </p>
          </div>
          <div className="rounded-[20px] bg-[#e5f0d8] px-8 py-7">
            <h3 className="text-[22px] font-semibold text-[#0f2a1d]">People</h3>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#0f2a1d]">One office team, working across functions.</p>
          </div>
          <div className="rounded-[20px] bg-[#8cc63f] px-8 py-7">
            <h3 className="text-[22px] font-semibold text-[#0f2a1d]">Expertise</h3>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#0f2a1d]">Skills that support day-to-day operations.</p>
          </div>
          <div className="rounded-[20px] bg-[#ffffff] px-8 py-7">
            <h3 className="text-[22px] font-semibold text-[#0f2a1d]">Commitment</h3>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#0f2a1d]">A shared focus on organisational goals.</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28" id="our-history">
        <div className="mx-auto grid max-w-[1184px] gap-12 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Our history</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,3.6vw,3.25rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[var(--ink)]">
              A journey of growth,{" "}
              <span className="brand-gradient-text">built on knowledge and commitment.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#355445]">
              From farmer education initiatives in Nashik to a growing agricultural technology company,
              every milestone reflects our commitment to supporting agriculture through knowledge, innovation
              and practical field solutions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.18em] text-[var(--mid)] uppercase">
              <span>2011</span>
              <span className="h-px w-10 bg-[var(--mid)]/40" />
              <span>2026</span>
            </div>
          </div>

          <div className="reveal border-l border-[var(--deep)]/10 pl-8 md:pl-10">
            <ol className="space-y-10" aria-label="Dhruv Agritechnologies milestones">
              {milestones.map((m, index) => {
                const isYear = /^\d{4}$/.test(m.year);

                return (
                  <li key={m.year + m.title} className="relative border-b border-[var(--deep)]/10 pb-10 last:border-0 last:pb-0">
                    <span
                      className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full bg-[var(--mid)] ring-4 ring-white md:-left-[46px]"
                      aria-hidden="true"
                    />
                    <div className="grid gap-3 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-6">
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.18em] text-[var(--mid)] uppercase tabular-nums">
                          {String(index + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
                        </p>
                        <p
                          className={`mt-2 font-heading font-medium tracking-[-0.035em] text-[var(--deep)] tabular-nums ${
                            isYear ? "text-[clamp(1.8rem,3vw,2.5rem)] leading-none" : "text-[clamp(1.05rem,1.8vw,1.35rem)] leading-tight"
                          }`}
                        >
                          {m.year}
                        </p>
                        <p className="mt-2 text-xs font-semibold tracking-[0.1em] text-[#5a6f61] uppercase">{m.label}</p>
                      </div>
                      <div>
                        <h3 className="font-heading text-[1.25rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--ink)] md:text-[1.5rem]">
                          {m.title}
                        </h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#355445]">{m.body}</p>
                        {m.stats && (
                          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--deep)]/10 pt-4">
                            {m.stats.map((s) => (
                              <div key={s.label}>
                                <dt className="text-[11px] font-semibold tracking-[0.12em] text-[#5a6f61] uppercase">
                                  {s.label}
                                </dt>
                                <dd className="mt-1 font-heading text-2xl font-medium tracking-[-0.03em] text-[var(--deep)] tabular-nums">
                                  {s.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {m.image && (
                          <figure className="mt-5 overflow-hidden rounded-[16px] bg-[var(--cream)]">
                            <div className="relative h-[180px] md:h-[220px]">
                              <Image
                                src={m.image}
                                alt={m.imageAlt || m.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 520px"
                              />
                            </div>
                            {m.imageCaption && (
                              <figcaption className="border-t border-[var(--deep)]/5 px-4 py-2.5 text-xs text-[#5a6f61]">
                                {m.imageCaption}
                              </figcaption>
                            )}
                          </figure>
                        )}
                        {m.images && (
                          <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            {m.images.map((img) => (
                              <figure key={img.src} className="overflow-hidden rounded-[16px] bg-[var(--cream)]">
                                <div className="relative h-[140px] md:h-[160px]">
                                  <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 640px) 100vw, 260px"
                                  />
                                </div>
                                <figcaption className="border-t border-[var(--deep)]/5 px-3 py-2 text-[11px] leading-relaxed text-[#5a6f61]">
                                  {img.caption}
                                </figcaption>
                              </figure>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf2] px-6 py-14">
        <div className="mx-auto max-w-[1184px]">
          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-3">
              <article className="flex min-w-0 flex-col rounded-[20px] bg-[#0f2a1d] p-10 md:col-span-2">
                <h2 className="font-heading text-[48px] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
                  Built around grower success.
                </h2>
                <p className="mt-6 text-[18px] leading-[1.6] text-[#d5e5da]">
                  Our approach combines advanced crop nutrition, crop care solutions and practical agronomic
                  support to help growers improve crop performance and make more informed farming decisions.
                </p>
              </article>
              <article className="flex min-w-0 flex-col rounded-[20px] bg-[#e5f0d8] p-8">
                <div className="flex h-[130px] items-center justify-center">
                  <svg viewBox="0 0 320 130" className="h-[130px] w-full max-w-[320px]" aria-hidden="true">
                    <path
                      d="M18 111 C82 98 128 120 190 109 C238 101 270 104 302 110"
                      fill="none"
                      stroke="#8B6B43"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="124" cy="99" r="4" fill="#D7A72F" className="bento-dot bento-dot-1" />
                    <circle cx="160" cy="96" r="4" fill="#D7A72F" className="bento-dot bento-dot-2" />
                    <circle cx="196" cy="99" r="4" fill="#D7A72F" className="bento-dot bento-dot-3" />
                    <g className="bento-sway">
                      <path
                        d="M160 108 C157 88 164 69 159 48"
                        fill="none"
                        stroke="#2F6B3C"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path d="M159 76 C140 74 129 60 130 46 C147 47 158 59 159 76Z" fill="#4E9A45" />
                      <path d="M160 64 C178 60 188 46 188 34 C171 35 160 47 160 64Z" fill="#6BB447" />
                      <path d="M159 50 C151 42 150 32 154 25 C162 32 163 42 159 50Z" fill="#7FC553" />
                    </g>
                  </svg>
                </div>
                <h3 className="mt-5 font-heading text-2xl font-semibold tracking-[-0.02em] text-[#0f2a1d]">
                  Crop Nutrition
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#33503f]">
                  A portfolio of crop nutrition solutions developed to support healthier plant development,
                  improved nutrient efficiency and stronger crop performance. Our range includes chelated
                  micronutrients, speciality fertilisers and advanced nutrition technologies designed for
                  modern agriculture.
                </p>
              </article>
            </div>
            <div className="grid gap-4 md:grid-cols-5">
              <article className="flex min-w-0 flex-col rounded-[20px] bg-white p-8 md:col-span-2">
                <div className="flex h-[130px] items-center justify-center">
                  <svg viewBox="0 0 320 130" className="h-[130px] w-full max-w-[320px]" aria-hidden="true">
                    <g className="bento-shield">
                      <path
                        d="M160 24 C141 36 122 40 122 40 C122 77 133 101 160 113 C187 101 198 77 198 40 C198 40 179 36 160 24Z"
                        fill="#D7EAD2"
                      />
                    </g>
                    <path
                      d="M18 111 C82 98 128 120 190 109 C238 101 270 104 302 110"
                      fill="none"
                      stroke="#8B6B43"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <g className="bento-sway">
                      <path
                        d="M160 108 C158 88 161 69 158 51"
                        fill="none"
                        stroke="#2F6B3C"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path d="M158 80 C139 78 128 64 129 51 C146 52 157 64 158 80Z" fill="#4E9A45" />
                      <path d="M159 70 C177 66 187 52 187 40 C170 41 159 53 159 70Z" fill="#6BB447" />
                      <path d="M158 56 C150 48 149 38 153 31 C161 38 162 48 158 56Z" fill="#7FC553" />
                    </g>
                  </svg>
                </div>
                <h3 className="mt-5 font-heading text-2xl font-semibold tracking-[-0.02em] text-[#0f2a1d]">
                  Crop Care
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#33503f]">
                  Integrated crop care solutions designed to complement nutrition programs and support crop
                  health throughout the growing cycle. Our portfolio addresses practical agricultural
                  challenges while helping growers maintain stronger field performance.
                </p>
              </article>
              <article className="flex min-w-0 flex-col rounded-[20px] bg-[#8cc63f] p-8 md:col-span-3">
                <div className="flex h-[130px] items-center justify-center">
                  <svg viewBox="0 0 320 130" className="h-[130px] w-full max-w-[320px]" aria-hidden="true">
                    <path
                      d="M18 111 C82 98 128 120 190 109 C238 101 270 104 302 110"
                      fill="none"
                      stroke="#8B6B43"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <g className="bento-sway">
                      <path
                        d="M112 108 C116 87 110 66 114 45"
                        fill="none"
                        stroke="#7A9B34"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <ellipse cx="106" cy="72" rx="5" ry="10" fill="#D7A72F" transform="rotate(-35 106 72)" />
                      <ellipse cx="122" cy="64" rx="5" ry="10" fill="#E0B94A" transform="rotate(35 122 64)" />
                      <ellipse cx="107" cy="54" rx="5" ry="10" fill="#D7A72F" transform="rotate(-35 107 54)" />
                      <ellipse cx="123" cy="46" rx="5" ry="10" fill="#E0B94A" transform="rotate(35 123 46)" />
                    </g>
                    <g className="bento-sway">
                      <path
                        d="M144 108 C148 89 140 68 145 50"
                        fill="none"
                        stroke="#7A9B34"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <ellipse cx="138" cy="76" rx="5" ry="10" fill="#D7A72F" transform="rotate(-35 138 76)" />
                      <ellipse cx="154" cy="68" rx="5" ry="10" fill="#E0B94A" transform="rotate(35 154 68)" />
                      <ellipse cx="139" cy="58" rx="5" ry="10" fill="#D7A72F" transform="rotate(-35 139 58)" />
                      <ellipse cx="155" cy="50" rx="5" ry="10" fill="#E0B94A" transform="rotate(35 155 50)" />
                    </g>
                    <path d="M184 105 C191 87 207 75 226 73 C220 90 204 103 184 105Z" fill="#4E9A45" />
                    <circle cx="245" cy="70" r="19" fill="#FFFFFF" fillOpacity="0.35" stroke="#2F6B3C" strokeWidth="4" />
                    <path d="M258 84 L272 98" stroke="#2F6B3C" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="mt-5 font-heading text-2xl font-semibold tracking-[-0.02em] text-[#0f2a1d]">
                  Grower Support
                </h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-[#0f2a1d]">
                  Beyond products, we provide technical guidance and field-focused services including farmer
                  training, soil testing, water analysis and petiole testing to support more informed crop
                  management decisions.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="reveal">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Our story</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4.8vw,4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
              From agricultural knowledge{" "}
              <span className="brand-gradient-text">to meaningful field impact.</span>
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-[#355445]">
              Established in Nashik in 2011, Dhruv Agritechnologies was founded with a commitment to
              sharing practical agricultural knowledge and helping growers make better decisions in the
              field. Over the years, that foundation has grown into a science-driven organisation focused
              on crop nutrition, crop care and farmer-centric innovation.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-[#355445]">
              While our company has evolved, our purpose remains unchanged: delivering solutions that
              support healthier crops, improved productivity and sustainable agricultural growth.
            </p>
            <a href="#our-history" className="mt-10 inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)]">
              Discover our journey <ArrowIcon />
            </a>
          </div>
          <div className="reveal home-media-card relative overflow-hidden rounded-[36px] shadow-[0_24px_70px_rgba(14,59,42,0.10)]">
            <Image src="/media/company/neofert-laboratory-2023.jpg" alt="Dhruv laboratory equipment used for agricultural product testing" width={1400} height={1000} className="home-media-img h-full w-full object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            <span aria-hidden="true" className="home-media-sheen pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--deep)]/30 via-transparent to-transparent opacity-0" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0b2a1d]/70 to-transparent px-6 py-6 text-white">
              <p className="text-sm font-medium">Laboratory &amp; Research · Nashik</p>
            </div>
          </div>
        </div>
      </section>

      <section id="our-facilities" className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="reveal home-media-card relative overflow-hidden rounded-[36px] shadow-[0_24px_70px_rgba(14,59,42,0.10)]">
            <Image src="/media/company/neofert-production-2023.jpg" alt="Production equipment at Dhruv's manufacturing facility" width={1400} height={1000} className="home-media-img h-full w-full object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            <span aria-hidden="true" className="home-media-sheen pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--deep)]/30 via-transparent to-transparent opacity-0" />
          </div>
          <div className="reveal">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Inside Dhruv</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4.8vw,4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
              Where agricultural science{" "}
              <span className="brand-gradient-text">becomes practical innovation.</span>
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-[#355445]">
              Behind every product is a foundation of research, testing and continuous improvement. Our
              laboratory and technical facilities support analytical, thermal and physical testing that help
              ensure consistency, quality and performance across our agricultural solutions.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-[#355445]">
              From product development to quality validation, these capabilities strengthen our commitment
              to delivering reliable crop nutrition and crop care solutions for modern agriculture.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/about-us/manufacturing-and-research" className="inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)]">
                Explore our facilities <ArrowIcon />
              </Link>
              <Link href="/products" className="inline-flex items-center gap-3 rounded-full border border-[#0e3b2a]/20 bg-white px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)]">
                See our products <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
