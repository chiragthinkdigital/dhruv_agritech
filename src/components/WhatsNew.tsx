import Image from "next/image";
import Link from "next/link";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const brcImages = [
  { src: "/media/company/brc-2026/award-presentation.jpg", alt: "Award presentation at the 4th BRAND R.Comm Agriculture Summit & Awards 2026" },
  { src: "/media/company/brc-2026/book-launch.jpg", alt: "Group photograph at The Snail Show Coffee Table Book launch at BRAND R.COMM 2026" },
  { src: "/media/company/brc-2026/panel-discussion.jpg", alt: "Speaker participating in an agricultural industry panel discussion at BRAND R.COMM 2026" },
  { src: "/media/company/brc-2026/event-memento.jpg", alt: "Presentation of a commemorative memento at the agriculture summit" },
];

const aimImages = [
  { src: "/media/company/aim-b2b-conclave-2026-1916.jpg", alt: "Dhruv Agritechnologies exhibition booth showcasing crop nutrition and agricultural solutions at AIM B2B Conclave 2026" },
  { src: "/media/company/aim-b2b-conclave-2026-2048.jpg", alt: "Dhruv Agritechnologies team at the AIM B2B Conclave 2026 exhibition booth" },
  { src: "/media/company/aim-b2b-conclave-2026-1767.jpg", alt: "Industry delegates engaging at the Dhruv Agritechnologies exhibition booth during AIM B2B Conclave 2026" },
  { src: "/media/company/aim-b2b-conclave-2026-1964.jpg", alt: "Dhruv Agritechnologies representative presenting at AIM B2B Conclave 2026" },
  { src: "/media/company/aim-b2b-conclave-2026-1807.jpg", alt: "Dhruv Agritechnologies representatives meeting visitors at the AIM B2B Conclave 2026 booth" },
];

const engagements = [
  {
    title: "6th National Crop Nutrition Summit & B2B Expo",
    date: "February 2026",
    tag: "Industry summit",
    image: "/media/company/imma-summit-gathering-hd.webp",
    alt: "Industry representatives gathered on stage at the IMMA 6th National Crop Nutrition Summit and B2B Expo",
    summary: "Advancing crop nutrition through industry collaboration.",
    body: "Dhruv Agritechnologies’ participation in the 6th National Crop Nutrition Summit & B2B Expo reflects its engagement with India’s crop nutrition industry. The summit brought industry stakeholders together to exchange ideas, strengthen connections and discuss the future of agricultural inputs.",
  },
  {
    title: "Farmer Awards Ceremony",
    date: "February 2026",
    tag: "Farmer recognition",
    image: "/media/company/imma-farmer-award-hd.webp",
    alt: "Participants gathered on stage during the summit’s Farmer Awards Ceremony",
    summary: "Celebrating practical knowledge in onion cultivation.",
    body: "At the summit’s Farmer Awards, Mr. Ravindra Bapu Gunjal was presented with the “Best Practices in Onion Cultivation” award.",
  },
  {
    title: "PMFAI 2025 Panel Discussion",
    date: "2025",
    tag: "Industry leadership",
    image: "/media/company/industry-panel.webp",
    alt: "IMMA panelists at PMFAI 2025 industry discussion",
    summary: "Industry perspectives on residue-free integrated nutrition management.",
    body: "The panel discussion focused on “Achieving Residue-Free Integrated Nutrition Management.”",
  },
];

const globalStories = [
  {
    place: "Sinvochem · China",
    title: "Strengthening International Technical Partnerships",
    image: "/media/company/sinvochem-reception.jpg",
    alt: "Dhruv and Azelis India visitors at the Sinvochem reception in China",
    body: "Exchange of insights on advanced formulation technologies and sustainable crop nutrition solutions.",
    href: "https://www.linkedin.com/posts/kiran-antre-785ab933_followers-cac-shanghai-ugcPost-7440993860534669312-ovZE/",
    cta: "View LinkedIn post",
  },
  {
    place: "Valencia, Spain · 2024",
    title: "Driving Agricultural Innovation Through Global Collaboration",
    image: "/media/company/biostimulants-europe-2024.webp",
    alt: "Dhruv delegation at the International Bio-Stimulant Summit in Valencia, Spain, 2024",
    body: "Participation in the Indian delegation discussing next-generation agricultural technologies at the International Bio-Stimulant Summit.",
    href: "/global-presence",
    cta: "Explore global presence",
  },
];

const impact = [
  { value: "35+", label: "Industry events" },
  { value: "15+", label: "Global collaborations" },
  { value: "5,000+", label: "Farmers impacted" },
];

export default function WhatsNew() {
  return (
    <div className="bg-[var(--cream)] pt-24">
      <section className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-[1600px]">
          <nav aria-label="Breadcrumb" className="text-sm text-[#5a6f61]">
            <Link href="/" className="transition-colors hover:text-[var(--deep)]">Home</Link>
            <span className="mx-2 text-[#8a9a8e]">/</span>
            <span className="text-[var(--deep)]">Dhruv News</span>
          </nav>
          <div className="reveal mt-8 max-w-5xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Dhruv Newsroom</p>
            <p className="mt-3 text-sm font-semibold tracking-[0.08em] text-[#5a6f61] uppercase">Company stories &amp; events</p>
            <h1 className="mt-5 font-heading text-[clamp(2.6rem,6.2vw,5.8rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
              Where Agricultural Innovation Meets{" "}
              <span className="brand-gradient-text">Global Opportunity.</span>
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#355445]">
              Follow Dhruv Agritechnologies’ latest industry engagements, international collaborations, technology
              initiatives, farmer success stories and business growth milestones.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-4xl">
            <p className="text-sm font-bold tracking-[0.18em] text-[var(--mid)] uppercase">Event spotlight · 04 December 2026 · New Delhi</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4.8vw,4rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
              Celebrating Leadership, Legacy &amp;{" "}
              <span className="brand-gradient-text">the Future of Agriculture.</span>
            </h2>
            <p className="mt-5 font-heading text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-[var(--deep)]">
              Dhruv at the 4th BRAND R.Comm Agriculture Summit &amp; Awards 2026
            </p>
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
            <div className="reveal">
              <p className="text-lg leading-relaxed text-[#355445]">
                Dhruv Agritechnologies was honoured to participate in the prestigious launch of the third edition of
                The Snail Show Coffee Table Book, <strong className="font-semibold text-[var(--ink)]">Beyond Limits: Leaders, Legacies, The Future of Agriculture.</strong>
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                Bringing together distinguished industry leaders, innovators and changemakers, the summit celebrated
                agricultural leadership, meaningful collaboration and the transformative power of innovation.
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                For Dhruv Agritechnologies, agriculture represents a responsibility and a lasting opportunity to empower
                farming communities and build a more sustainable future.
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                We extend our congratulations to Mr. Amit Khare and the entire Snail Integral Pvt. Ltd. team for this
                remarkable initiative celebrating agricultural leadership and entrepreneurial journeys.
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                Together, we move beyond limits, shaping a stronger and more sustainable future for agriculture.
              </p>
              <a
                href="https://lnkd.in/p/di_uJw3S"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#0e3b2a]/20 bg-[var(--cream)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                Original event post <ArrowIcon />
              </a>
            </div>
            <div className="reveal grid gap-4 sm:grid-cols-2">
              {brcImages.map((image, index) => (
                <figure key={image.src} className={`overflow-hidden rounded-[24px] bg-[var(--cream)] ${index === 0 ? "sm:col-span-2" : ""}`}>
                  <div className={`relative ${index === 0 ? "h-[280px] md:h-[360px]" : "h-[220px]"}`}>
                    <Image src={image.src} alt={image.alt} fill className="object-cover" sizes={index === 0 ? "(max-width: 1024px) 100vw, 55vw" : "(max-width: 640px) 100vw, 28vw"} />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
            <div className="reveal">
              <p className="text-sm font-bold tracking-[0.18em] text-[var(--mid)] uppercase">Featured event</p>
              <h2 className="mt-5 font-heading text-[clamp(2.1rem,4.5vw,3.8rem)] font-medium leading-[1] tracking-[-0.035em] text-[var(--ink)]">
                AIM B2B Conclave 2026 &amp;{" "}
                <span className="brand-gradient-text">Global Agribusiness Forum 2026.</span>
              </h2>
              <p className="mt-6 font-heading text-[1.45rem] font-medium leading-tight tracking-[-0.02em] text-[var(--deep)]">
                Platinum Sponsor Spotlight: Dhruv Agritechnologies at AIM B2B Conclave 2026
              </p>
              <p className="mt-6 text-base leading-relaxed text-[#355445]">
                At AIM B2B Conclave 2026, Dhruv Agritechnologies Pvt. Ltd. joined as Platinum Sponsor and highlighted
                its work across research, product development and manufacturing.
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                The presentation offered delegates and industry professionals insight into the technologies and development
                priorities guiding the company’s response to evolving agricultural needs.
              </p>
              <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[20px] bg-white p-5">
                  <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Role</dt>
                  <dd className="mt-2 text-sm font-semibold text-[var(--ink)]">Platinum Sponsor</dd>
                </div>
                <div className="rounded-[20px] bg-white p-5">
                  <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Focus</dt>
                  <dd className="mt-2 text-sm font-semibold text-[var(--ink)]">Agro-input innovation</dd>
                </div>
                <div className="rounded-[20px] bg-white p-5">
                  <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Platform</dt>
                  <dd className="mt-2 text-sm font-semibold text-[var(--ink)]">AIM B2B Conclave 2026</dd>
                </div>
              </dl>
            </div>
            <div className="reveal grid gap-4 sm:grid-cols-2">
              {aimImages.map((image, index) => (
                <figure key={image.src} className={`overflow-hidden rounded-[24px] bg-white ${index === 0 ? "sm:col-span-2" : ""}`}>
                  <div className={`relative ${index === 0 ? "h-[280px] md:h-[340px]" : "h-[200px]"}`}>
                    <Image src={image.src} alt={image.alt} fill className="object-cover" sizes={index === 0 ? "(max-width: 1024px) 100vw, 55vw" : "(max-width: 640px) 100vw, 28vw"} />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Across the industry</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Latest industry <span className="brand-gradient-text">engagements.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#355445]">
              Company participation, industry exchange and farmer recognition.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {engagements.map((item) => (
              <article key={item.title} className="reveal flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#0e3b2a]/10 bg-[var(--cream)]">
                <div className="relative h-[240px]">
                  <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold tracking-[0.14em] uppercase">
                    <span className="text-[var(--mid)]">{item.tag}</span>
                    <span className="text-[#6a7f72]">{item.date}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-[1.7rem] font-medium leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#355445]">{item.summary}</p>
                  <details className="group mt-5">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]">
                      <span className="group-open:hidden">Read more</span>
                      <span className="hidden group-open:inline">Show less</span>
                    </summary>
                    <p className="mt-4 text-sm leading-relaxed text-[#355445]">{item.body}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f2a1d] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1184px] gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="reveal">
            <p className="text-sm font-bold tracking-[0.2em] text-[#cfe0d5] uppercase">Farmer impact</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4.5vw,4rem)] font-medium leading-[1] tracking-[-0.035em] text-white">
              Recognising Excellence in{" "}
              <span className="text-[#d7e9bf]">Progressive Farming.</span>
            </h2>
            <blockquote className="mt-8 border-l border-[#d7e9bf]/40 pl-6 font-heading text-[1.8rem] font-medium leading-tight tracking-[-0.02em] text-white">
              “Best Practices in Onion Cultivation”
            </blockquote>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#d5e5da]">
              Mr. Ravindra Bapu Gunjal received the Best Practices in Onion Cultivation Award during the Farmer Awards Ceremony.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Progressive farming", "Knowledge sharing", "Farmer recognition", "Agricultural excellence"].map((tag) => (
                <span key={tag} className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold tracking-[0.08em] text-[#e7f1ea] uppercase">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="reveal relative overflow-hidden rounded-[32px]">
            <Image
              src="/media/company/imma-farmer-award-hd.webp"
              alt="Mr. Ravindra Bapu Gunjal receiving the Best Practices in Onion Cultivation award"
              width={1400}
              height={1000}
              className="h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Global presence</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Ideas and partnerships{" "}
              <span className="brand-gradient-text">across borders.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#355445]">
              Technical exchange and participation in international forums.
            </p>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {globalStories.map((story) => (
              <article key={story.title} className="reveal overflow-hidden rounded-[28px] border border-[#0e3b2a]/10 bg-[var(--cream)]">
                <div className="relative h-[280px] md:h-[340px]">
                  <Image src={story.image} alt={story.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                </div>
                <div className="p-7 md:p-8">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[var(--mid)] uppercase">{story.place}</p>
                  <h3 className="mt-4 font-heading text-[1.8rem] font-medium leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">{story.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-[#355445]">{story.body}</p>
                  {story.href.startsWith("http") ? (
                    <a
                      href={story.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                    >
                      {story.cta} <ArrowIcon />
                    </a>
                  ) : (
                    <Link
                      href={story.href}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                    >
                      {story.cta} <ArrowIcon />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Dhruv impact</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Progress built through{" "}
              <span className="brand-gradient-text">participation and connection.</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[#5a6f61]">Indicative estimates; figures pending internal verification.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {impact.map((item) => (
              <div key={item.label} className="reveal rounded-[28px] border border-[#0e3b2a]/10 bg-white p-8">
                <p className="font-heading text-5xl font-medium tracking-[-0.04em] text-[var(--deep)] tabular-nums">{item.value}</p>
                <p className="mt-4 text-base font-semibold text-[var(--ink)]">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-14 flex flex-col gap-6 rounded-[32px] bg-[#0f2a1d] px-8 py-10 md:flex-row md:items-end md:justify-between md:px-10">
            <div className="max-w-3xl">
              <p className="text-sm font-bold tracking-[0.2em] text-[#cfe0d5] uppercase">Stay connected with Dhruv News</p>
              <h3 className="mt-4 font-heading text-[clamp(1.8rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                Advancing agriculture through innovation, collaboration &amp; technology.
              </h3>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:bg-[#eef5ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]">
                Explore solutions <ArrowIcon />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]">
                Contact Dhruv <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
