import Link from "next/link";
import TechnologyPlatforms from "@/components/TechnologyPlatforms";
import TechnologySequence from "@/components/TechnologySequence";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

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
    <div className="bg-[#0b2a1d] pt-24">
      <TechnologySequence />
      <TechnologyPlatforms />

      <section id="technology-films" className="scroll-mt-24 bg-white px-6 py-20 md:px-10 md:py-28">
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
