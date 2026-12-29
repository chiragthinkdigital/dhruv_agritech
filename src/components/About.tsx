import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section className="bg-white px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal order-2 lg:order-1">
          <p className="relative z-10 mb-6 font-bold uppercase text-[var(--mid)]">
          <span className="text-sm tracking-[0.2em]">About </span>
          <span className="text-xl tracking-[0.12em] md:text-3xl">Dhruv AgriTechnologies</span>
        </p>
          <h2 className="mt-5 max-w-[760px] font-heading text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
            Research-driven solutions for{" "}
            <span className="brand-gradient-text">modern agriculture</span>
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#355445]">
           
Dhruv Agritechnologies Pvt. Ltd. is a research-driven agricultural solutions company specialising in specialty fertilizers, chelated micronutrients, biostimulants, and advanced crop nutrition products, backed by modern manufacturing infrastructure in Nashik, Maharashtra.
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#355445]">
            Driven by scientific research, innovation, and quality, the company develops solutions that improve nutrient efficiency, enhance crop productivity, and promote sustainable agriculture across domestic and international markets.
          </p>
          <Link
            href="/about-us"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
          >
            Our Story
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="reveal home-media-card relative order-1 overflow-hidden rounded-[40px] bg-[var(--cream)] shadow-[0_24px_70px_rgba(14,59,42,0.1)] lg:order-2">
          <Image
            src="/media/company/manufacturing-hero-building2.jpg"
            alt="Dhruv Agritechnologies manufacturing facility"
            width={1400}
            height={1000}
            className="home-media-img h-full w-full object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <span
            aria-hidden="true"
            className="home-media-sheen pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--deep)]/30 via-transparent to-transparent opacity-0"
          />
        </div>
      </div>
    </section>
  );
}
