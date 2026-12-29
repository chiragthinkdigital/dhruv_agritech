import Image from "next/image";
import Link from "next/link";

export default function Recognition() {
  return (
    <section className="bg-[var(--cream)] px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal home-media-card relative overflow-hidden rounded-[40px] bg-white shadow-[0_24px_70px_rgba(14,59,42,0.1)]">
          <Image
            src="/media/company/home-award-ceremony-hd.webp"
            alt="Dhruv Agritechnologies representatives at a recognition ceremony with the event backdrop and company branding"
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

        <div className="reveal">
          <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">
            A Milestone of Recognition
          </p>
          <h2 className="mt-5 max-w-[760px] font-heading text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
            Honoured for a journey of{" "}
            <span className="brand-gradient-text">impact</span>
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#355445]">
           Dhruv Agritechnologies was honoured for its outstanding contribution to agricultural innovation and farmer-focused solutions, recognising years of dedication to strengthening Indian agriculture.
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#355445]">
            This achievement celebrates the collective efforts of our farmers, partners, customers, and team, reinforcing our commitment to delivering science-led solutions for a better agricultural future.
          </p>
        
          <Link
            href="/about-us"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-[var(--mid)]/30 px-7 py-4 text-sm font-bold tracking-[0.08em] text-[var(--deep)] uppercase transition-colors hover:bg-[var(--deep)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
          >
            Our Journey
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
