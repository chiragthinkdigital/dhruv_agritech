import Image from "next/image";
import Link from "next/link";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const navItems = [
  { number: "01", label: "Manufacturing", href: "#manufacturing" },
  { number: "02", label: "R&D", href: "#research" },
  { number: "03", label: "From product to practice", href: "#validation" },
  { number: "04", label: "Manufacturing unit", href: "#visit" },
];

const equipment = ["Spray dryer", "Reaction vessels", "Blenders", "Automatic liquid-filling line"];

const processCards = [
  {
    number: "01",
    title: "Analytical Evaluation",
    body: "We compare nutrient composition and measured product characteristics to guide formulation decisions.",
  },
  {
    number: "02",
    title: "Quality & Validation",
    body: "Our procedures focus on dependable performance and consistency from one batch to the next.",
  },
  {
    number: "03",
    title: "Learning from the Field",
    body: "Changing crop needs and growing conditions keep product development responsive.",
  },
];

const validationSteps = ["Crop observation", "Product assessment", "Independent review", "Field application"];

export default function ManufacturingResearch() {
  return (
    <div className="bg-[var(--cream)] pt-24">
      <section className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-[1600px]">
          <nav aria-label="Breadcrumb" className="text-sm text-[#5a6f61]">
            <Link href="/" className="transition-colors hover:text-[var(--deep)]">Home</Link>
            <span className="mx-2 text-[#8a9a8e]">/</span>
            <span className="text-[var(--deep)]">Manufacturing &amp; R&amp;D</span>
          </nav>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <div className="reveal">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Manufacturing &amp; R&amp;D</p>
              <h1 className="mt-5 max-w-[980px] font-heading text-[clamp(2.6rem,6.2vw,5.8rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
                Powering Agricultural Growth Through{" "}
                <span className="brand-gradient-text">Precision Manufacturing.</span>
              </h1>
              <p className="mt-8 text-lg leading-relaxed text-[#355445]">MIDC Shinde, Nashik</p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#manufacturing"
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Explore the facility <ArrowIcon />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-full border border-[#0e3b2a]/20 bg-white/70 px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Contact Dhruv <ArrowIcon />
                </Link>
              </div>
            </div>
            <div className="reveal relative overflow-hidden rounded-[36px] shadow-[0_24px_70px_rgba(14,59,42,0.12)]">
              <Image
                src="/media/company/manufacturing-hero-building-clean.png"
                alt="Dhruv Agritechnologies manufacturing building in MIDC Shinde, Nashik"
                width={1400}
                height={980}
                priority
                className="h-full min-h-[320px] w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>

          <div className="reveal mt-12 grid gap-3 border-t border-[var(--deep)]/10 pt-8 sm:grid-cols-2 xl:grid-cols-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-start gap-4 rounded-[20px] border border-[#0e3b2a]/10 bg-white/70 px-5 py-5 transition-colors hover:border-[var(--mid)]/40 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                <span className="text-sm font-bold tracking-[0.14em] text-[var(--mid)]">{item.number}</span>
                <span className="font-heading text-lg font-medium tracking-[-0.02em] text-[var(--ink)]">{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="manufacturing" className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:items-start">
            <div className="reveal">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">01 / Facility equipment</p>
              <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
                Production equipment{" "}
                <span className="brand-gradient-text">at the facility.</span>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#355445]">
                Our manufacturing facility is equipped with:
              </p>
              <div className="mt-8 border-t border-[var(--deep)]/10">
                {equipment.map((item, index) => (
                  <div key={item} className="grid grid-cols-[64px_minmax(0,1fr)] gap-4 border-b border-[var(--deep)]/10 py-5">
                    <span className="font-heading text-xl font-medium text-[var(--mid)] tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg leading-relaxed text-[var(--ink)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal">
              <figure className="overflow-hidden rounded-[28px] bg-[var(--cream)]">
                <Image
                  src="/media/company/production-equipment.webp"
                  alt="Production equipment at Dhruv Agritechnologies facility"
                  width={1400}
                  height={1000}
                  className="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
                <figcaption className="border-t border-[var(--deep)]/8 px-5 py-4 text-sm text-[#5a6f61]">
                  Production equipment at the facility.
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="reveal rounded-[28px] bg-[#0f2a1d] p-8 text-white md:p-10">
              <p className="text-sm font-bold tracking-[0.18em] text-[#cfe0d5] uppercase">Annual capacity</p>
              <p className="mt-5 font-heading text-[clamp(2rem,4vw,3.4rem)] font-medium leading-none tracking-[-0.04em]">
                10,500 <span className="text-[#d7e9bf]">Metric Ton per year</span>
              </p>
              <p className="mt-4 text-base text-[#d5e5da]">Powder Formulations</p>
            </article>
            <article className="reveal rounded-[28px] border border-[#0e3b2a]/10 bg-[var(--cream)] p-8 md:p-10">
              <p className="text-sm font-bold tracking-[0.18em] text-[var(--mid)] uppercase">Annual capacity</p>
              <p className="mt-5 font-heading text-[clamp(2rem,4vw,3.4rem)] font-medium leading-none tracking-[-0.04em] text-[var(--ink)]">
                13,500 <span className="text-[var(--mid)]">Kilolitre per year</span>
              </p>
              <p className="mt-4 text-base text-[#355445]">Liquid Formulations</p>
            </article>
          </div>
        </div>
      </section>

      <section id="research" className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="reveal">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">02 / Agricultural development</p>
              <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
                Advancing Agriculture Through{" "}
                <span className="brand-gradient-text">Research, Innovation &amp; Knowledge.</span>
              </h2>
              <p className="mt-7 text-lg leading-relaxed text-[#355445]">
                At Dhruv Agritechnologies, crop-nutrition expertise, agricultural understanding and practical field
                experience come together to shape solutions for modern farming and long-term progress.
              </p>
              <p className="mt-6 text-base leading-relaxed text-[#355445]">
                Close observation helps connect crop needs with considered product decisions.
              </p>
            </div>
            <div className="reveal grid gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-[24px] bg-white">
                <div className="relative h-[260px] md:h-[340px]">
                  <Image
                    src="/media/company/research-lab-current.png"
                    alt="Crop samples and plant material arranged for product evaluation"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 28vw"
                  />
                </div>
              </figure>
              <figure className="overflow-hidden rounded-[24px] bg-white">
                <div className="relative h-[260px] md:h-[340px]">
                  <Image
                    src="/media/company/neofert-laboratory-2023.jpg"
                    alt="Crop samples and plant material being examined at a workbench"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 28vw"
                  />
                </div>
                <figcaption className="border-t border-[var(--deep)]/5 px-4 py-3 text-xs leading-relaxed text-[#5a6f61]">
                  Crop samples and plant material being examined at a workbench.
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
            <div className="reveal">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">From crop need to field response</p>
              <h3 className="mt-5 font-heading text-[clamp(1.9rem,3.5vw,3rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
                Start with the crop.{" "}
                <span className="brand-gradient-text">Shape what comes next.</span>
              </h3>
              <p className="mt-6 text-base leading-relaxed text-[#355445]">
                Each Dhruv solution starts with understanding what a crop needs. Our team brings agronomic knowledge
                together with product evaluation and field experience to shape practical support for healthier growth
                and productive farming.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {processCards.map((card) => (
                <article key={card.number} className="reveal rounded-[24px] border border-[#0e3b2a]/10 bg-white p-7">
                  <p className="text-sm font-bold tracking-[0.14em] text-[var(--mid)]">{card.number}</p>
                  <h4 className="mt-4 font-heading text-xl font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                    {card.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#355445]">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="validation" className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">03 / From product to practice</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Consistency from formulation{" "}
              <span className="brand-gradient-text">to field.</span>
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-[#355445]">
              When needed, Dhruv works with specialist external laboratories to support product reviews. The findings
              inform quality-focused decisions and help maintain consistent, dependable products.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {validationSteps.map((step, index) => (
              <div key={step} className="reveal rounded-[24px] bg-[var(--cream)] p-6">
                <p className="text-sm font-bold tracking-[0.14em] text-[var(--mid)] tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-4 font-heading text-xl font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                  {step}
                </p>
              </div>
            ))}
          </div>

          <figure className="reveal mt-10 rounded-[28px] border border-[#0e3b2a]/10 bg-[#f7faf2] p-8 md:p-10">
            <blockquote className="max-w-4xl font-heading text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.03em] text-[var(--ink)]">
              “Rooted in Nashik and shaped by crop-nutrition expertise, our work is only complete when it answers a real need in the field.”
            </blockquote>
            <figcaption className="mt-5 text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Rooted in Nashik</figcaption>
          </figure>
        </div>
      </section>

      <section id="visit" className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1184px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
          <div className="reveal">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">04 / Manufacturing unit</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Built in Nashik.{" "}
              <span className="brand-gradient-text">Ready to support growth.</span>
            </h2>
          </div>
          <div className="reveal rounded-[28px] bg-white p-8 md:p-10">
            <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Manufacturing Unit</p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink)]">
              Gut No. 466/A/3/12, MIDC Shinde, Naygaon Road, Nashik – 422102, Maharashtra, India.
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#355445]">
              For facility visits, supply queries or partnership enquiries, please contact Dhruv before travelling.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              Contact Dhruv <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1184px] gap-8 rounded-[36px] bg-[#0f2a1d] px-8 py-10 md:px-10 md:py-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="reveal">
            <p className="text-sm font-bold tracking-[0.2em] text-[#cfe0d5] uppercase">The Dhruv portfolio</p>
            <h2 className="mt-5 font-heading text-[clamp(2rem,4.5vw,3.8rem)] font-medium leading-[1.02] tracking-[-0.035em] text-white">
              Solutions shaped around{" "}
              <span className="text-[#d7e9bf]">the realities of farming.</span>
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#d5e5da]">
              Explore Dhruv crop-nutrition and crop-care products, informed by agronomic understanding, product evaluation and the needs of growers.
            </p>
          </div>
          <div className="reveal">
            <Link
              href="/products"
              className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:bg-[#eef5ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]"
            >
              Explore products <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
