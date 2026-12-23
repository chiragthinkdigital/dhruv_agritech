import Image from "next/image";
import Link from "next/link";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const features = [
  { number: "01", label: "NEOFERT Distributor" },
  { number: "02", label: "500 ml pack" },
  { number: "03", label: "Suitable for all crops" },
];


const films = [
  {
    title: "Neofert CBP Explainer",
    src: "/media/videos/neofert-cbp-explainer.mp4",
    poster: "/media/video-posters/neofert-cbp-root-story.optimized.webp",
  },
  {
    title: "CBP Technology: Ferrokopa",
    src: "/media/videos/cbp-ferrokopa-technology.mp4",
    poster: "/media/video-posters/ferrokopa-nutrient-formula.optimized.webp",
  },
];

export default function Technology() {
  return (
    <div className="bg-[var(--cream)] pt-24">
      <section className="relative overflow-hidden bg-[#0b2a1d] px-6 pb-0 md:px-10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_75%_40%,rgba(120,184,42,0.22),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_15%_80%,rgba(30,122,79,0.35),transparent_70%)]" />
        <div className="pointer-events-none absolute right-[8%] top-[12%] h-72 w-72 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute right-[10%] top-[16%] h-48 w-48 rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto max-w-[1600px]">
          <nav aria-label="Breadcrumb" className="pt-10 text-sm text-white/55 md:pt-14">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <span className="mx-2 text-white/30">/</span>
            <span className="text-white/85">Technology</span>
          </nav>

          <div className="grid gap-10 pb-12 pt-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-8 lg:pb-0 lg:pt-14">
            <div className="reveal max-w-3xl pb-2 lg:pb-20">
              <p className="inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] text-[#c8f169] uppercase">
                <span className="h-px w-8 bg-[#c8f169]/70" aria-hidden="true" />
                Technology
              </p>
              <h1 className="mt-6 font-heading text-[clamp(2.8rem,6.5vw,5.8rem)] font-medium leading-[0.92] tracking-[-0.04em] text-[#f7faf1]">
                Science that
                <span className="mt-1 block text-[#8ed462]">feeds the field.</span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/72">
                Explore Dhruv&apos;s agricultural technology, crop nutrition product range and research capabilities&mdash;built to perform where it matters most.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#technology-films"
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--lime)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--ink)] uppercase transition-colors hover:bg-[#d8f57f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8f169]"
                >
                  Watch technology films <ArrowIcon />
                </a>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:border-white/60 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8f169]"
                >
                  Explore products <ArrowIcon />
                </Link>
              </div>

              <div className="mt-14 grid grid-cols-3 gap-6 border-t border-white/12 pt-8 max-w-xl">
                {[
                  { value: "CBP", label: "Technology platform" },
                  { value: "500 ml", label: "Distributor pack" },
                  { value: "All crops", label: "Field application" },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="font-heading text-2xl font-medium tracking-[-0.02em] text-[#f7faf1] sm:text-[1.7rem]">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm leading-snug text-white/55">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal relative mx-auto flex w-full max-w-[620px] items-end justify-center lg:max-w-none">
              <div className="pointer-events-none absolute bottom-0 left-1/2 h-[72%] w-[88%] -translate-x-1/2 rounded-t-[220px] bg-[linear-gradient(180deg,rgba(200,241,105,0.16)_0%,rgba(120,184,42,0.06)_45%,rgba(11,42,29,0)_100%)]" />
              <div className="pointer-events-none absolute bottom-[10%] left-1/2 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <div className="relative z-10 w-full px-6 pb-0 pt-8 sm:px-10">
                <p className="mb-6 text-center text-[11px] font-bold tracking-[0.24em] text-white/45 uppercase">
                  Product spotlight
                </p>
                <div className="relative mx-auto h-[340px] w-full max-w-[320px] sm:h-[440px] sm:max-w-[360px] lg:h-[540px] lg:max-w-[400px]">
                  <Image
                    src="/media/technology/neofert-distributor-transparent.png"
                    alt="Original NEOFERT Distributor product packaging"
                    fill
                    priority
                    className="object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.35)]"
                    sizes="(max-width: 640px) 320px, (max-width: 1024px) 360px, 400px"
                  />
                </div>
              </div>
              <div className="absolute right-0 top-10 hidden rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur-sm sm:block lg:right-2 lg:top-16">
                <p className="text-[11px] font-bold tracking-[0.16em] text-[#c8f169] uppercase">NEOFERT</p>
                <p className="mt-1 font-heading text-lg font-medium text-white">Distributor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1184px] gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:items-start">
          <div className="reveal">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Explore Distributor</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Made for agriculture.{" "}
              <span className="brand-gradient-text">Made to be understood.</span>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#355445]">
              Original NEOFERT Distributor packaging. Suitable for all crops, as stated on the product label.
            </p>
          </div>
          <div className="reveal border-t border-[var(--deep)]/10">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-[var(--deep)]/10 py-6 md:grid-cols-[96px_minmax(0,1fr)] md:py-7"
              >
                <p className="font-heading text-2xl font-medium tracking-[-0.03em] text-[var(--mid)] tabular-nums">
                  {feature.number}
                </p>
                <p className="font-heading text-[1.35rem] font-medium leading-tight tracking-[-0.02em] text-[var(--ink)] md:text-[1.7rem]">
                  {feature.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0d2a1c] px-5 py-14 md:px-[72px] md:py-14">
        <div className="mx-auto max-w-[1140px]">
          <div className="reveal max-w-[800px]">
            <p className="font-sans text-[15px] font-bold tracking-[0.2em] text-[#b5e05a] uppercase">
              Technology Platforms
            </p>
            <h2 className="mt-5 font-heading text-[32px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[46px]">
              <span className="text-white">Practical technology, </span>
              <span className="text-[#b5e05a]">built for crop performance.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-[5fr_7fr]">
            <article className="reveal flex min-w-0 flex-col justify-between rounded-[28px] bg-[#b5e05a] p-10 text-[#0d2a1c] transition-transform duration-200 ease-out hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none">
              <div>
                <h3 className="font-heading text-[32px] font-medium leading-[1.15] tracking-[-0.02em]">
                  CBP Technology
                </h3>
                <p className="mt-5 font-sans text-[18px] leading-[1.6] text-[#0d2a1c]">
                  Explore the existing NEOFERT CBP and Ferrokopa technology films for an introduction to the company&apos;s product technology.
                </p>
              </div>
              <div className="mt-10">
                <a
                  href="#technology-films"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0d2a1c] px-7 py-3 font-sans text-[15px] font-bold tracking-[0.04em] text-white uppercase transition-transform duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f7faf3]"
                >
                  Watch technology films <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            <article className="reveal flex min-w-0 flex-col justify-between rounded-[28px] bg-[#f7faf3] p-10 text-[#0d2a1c] transition-transform duration-200 ease-out hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none">
              <div>
                <h3 className="font-heading text-[32px] font-medium leading-[1.15] tracking-[-0.02em]">
                  Chelated micronutrients
                </h3>
                <p className="mt-5 font-sans text-[18px] leading-[1.6] text-[#0d2a1c]">
                  Discover the NEOFERT chelated micronutrient product range, including zinc, iron, calcium, magnesium, copper and manganese formulations.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {["Zn", "Fe", "Ca", "Mg", "Cu", "Mn"].map((el) => (
                    <div
                      key={el}
                      className="flex h-[60px] w-[60px] items-center justify-center rounded-[14px] bg-[#e3efd8] font-sans text-[18px] font-semibold text-[#0d2a1c]"
                    >
                      {el}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-10">
                <Link
                  href="/products"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0d2a1c] px-7 py-3 font-sans text-[15px] font-bold tracking-[0.04em] text-white uppercase transition-transform duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b5e05a]"
                >
                  Browse micronutrient products <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="technology-films" className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Technology in action</p>
              <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
                See the science{" "}
                <span className="brand-gradient-text">behind the product.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[#355445]">
              Watch the existing NEOFERT CBP and Ferrokopa technology films for a closer look at formulation and product thinking.
            </p>
          </div>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {films.map((film) => (
              <article key={film.src} className="reveal min-w-0">
                <div className="overflow-hidden rounded-[28px] border border-[#0e3b2a]/10 bg-[#0f2a1d] shadow-[0_20px_50px_rgba(14,59,42,0.08)]">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={film.poster}
                    src={film.src}
                    className="aspect-video w-full bg-[#0f2a1d]"
                  />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {film.title}
                </h3>
              </article>
            ))}
          </div>
          <div className="reveal mt-14 flex flex-wrap items-center gap-4 border-t border-[var(--deep)]/10 pt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              Discuss a technology requirement <ArrowIcon />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-3 rounded-full border border-[#0e3b2a]/20 bg-white px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-[var(--cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              Browse all products <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
