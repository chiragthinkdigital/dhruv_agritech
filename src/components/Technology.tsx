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

const platforms = [
  {
    number: "01",
    title: "CBP Technology",
    body: "Explore the existing NEOFERT CBP and Ferrokopa technology films for an introduction to the company's product technology.",
    href: "#technology-films",
    cta: "Watch technology films",
    internal: true,
  },
  {
    number: "02",
    title: "Chelated micronutrients",
    body: "Discover the NEOFERT chelated micronutrient product range, including zinc, iron, calcium, magnesium, copper and manganese formulations.",
    href: "/products",
    cta: "Browse micronutrient products",
    internal: true,
  },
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
      <section className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-[1600px]">
          <nav aria-label="Breadcrumb" className="text-sm text-[#5a6f61]">
            <Link href="/" className="transition-colors hover:text-[var(--deep)]">Home</Link>
            <span className="mx-2 text-[#8a9a8e]">/</span>
            <span className="text-[var(--deep)]">Technology</span>
          </nav>
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <div className="reveal">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Technology</p>
              <h1 className="mt-5 max-w-[980px] font-heading text-[clamp(2.6rem,6.2vw,5.8rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
                Technology <span className="brand-gradient-text">for agriculture.</span>
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#355445]">
                Explore Dhruv&apos;s agricultural technology, crop nutrition product range and research capabilities.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#technology-films"
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Watch technology films <ArrowIcon />
                </a>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-3 rounded-full border border-[#0e3b2a]/20 bg-white/70 px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Explore products <ArrowIcon />
                </Link>
              </div>
            </div>
            <div className="reveal relative overflow-hidden rounded-[36px] border border-[#0e3b2a]/10 bg-[linear-gradient(180deg,#eef6ea_0%,#dbe9d3_100%)] px-8 py-10 shadow-[0_24px_70px_rgba(14,59,42,0.10)] md:px-10 md:py-12">
              <p className="text-xs font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Product spotlight</p>
              <p className="mt-4 max-w-sm font-heading text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
                NEOFERT Distributor
              </p>
              <div className="relative mx-auto mt-8 h-[360px] max-w-[280px] md:h-[440px]">
                <Image
                  src="/media/technology/neofert-distributor-transparent.png"
                  alt="Original NEOFERT Distributor product packaging"
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 768px) 280px, 320px"
                />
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

      <section className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Technology platforms</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Practical technology,{" "}
              <span className="brand-gradient-text">built for crop performance.</span>
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {platforms.map((platform) => (
              <article
                key={platform.number}
                className="reveal flex min-w-0 flex-col rounded-[28px] border border-[#0e3b2a]/10 bg-white p-8 md:p-10"
              >
                <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)]">{platform.number}</p>
                <h3 className="mt-5 font-heading text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--ink)]">
                  {platform.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-[#355445]">{platform.body}</p>
                <div className="mt-8">
                  {platform.internal ? (
                    <Link
                      href={platform.href}
                      className="inline-flex items-center gap-3 rounded-full border border-[#0e3b2a]/20 bg-[var(--cream)] px-6 py-3.5 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                    >
                      {platform.cta} <ArrowIcon />
                    </Link>
                  ) : (
                    <a
                      href={platform.href}
                      className="inline-flex items-center gap-3 rounded-full border border-[#0e3b2a]/20 bg-[var(--cream)] px-6 py-3.5 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                    >
                      {platform.cta} <ArrowIcon />
                    </a>
                  )}
                </div>
              </article>
            ))}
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
