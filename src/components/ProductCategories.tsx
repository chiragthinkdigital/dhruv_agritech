"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type SVGProps } from "react";

type Category = {
  name: string;
  href: string;
  image: string;
  Icon: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
};

type IconProps = SVGProps<SVGSVGElement>;

function FlaskConicalIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
      <path d="M6.453 15h11.094" />
      <path d="M8.5 2h7" />
    </svg>
  );
}
function SproutIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
    </svg>
  );
}
function LayersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
      <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
    </svg>
  );
}
function ShieldCheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
function Flower2Icon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
      <circle cx="12" cy="8" r="2" />
      <path d="M12 10v12" />
      <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z" />
      <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z" />
    </svg>
  );
}
function LeafIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}
function BugIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m8 2 1.88 1.88" />
      <path d="M14.12 3.88 16 2" />
      <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
      <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
      <path d="M12 20v-9" />
      <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
      <path d="M6 13H2" />
      <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
      <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
      <path d="M22 13h-4" />
      <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
    </svg>
  );
}
function DropletsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
      <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
    </svg>
  );
}
function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </svg>
  );
}
function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

const categories: Category[] = [
  { name: "Micronutrient Fertilisers", href: "/products?category=Micronutrient%20Fertilisers", image: "/images/Micronutrient%20Fertilisers.jpg", Icon: FlaskConicalIcon },
  { name: "Beneficial Elemental Fertiliser", href: "/products?category=Beneficial%20Elemental%20Fertiliser", image: "/images/Beneficial%20Elemental%20Fertiliser.jpg", Icon: SproutIcon },
  { name: "Speciality NPK and Micronutrient Fertilizer", href: "/products?category=Speciality%20NPK%20and%20Micronutrient%20Fertilizer1", image: "/images/Speciality%20NPK%20and%20Micronutrient%20Fertilizer1.jpg", Icon: LayersIcon },
  { name: "Nutrient Based Plant Protector", href: "/products?category=Nutrient%20Based%20Plant%20Protector", image: "/images/Nutrient%20Based%20Plant%20Protector.jpg", Icon: ShieldCheckIcon },
  { name: "Biostimulant Series", href: "/products?category=Biostimulant%20Series", image: "/images/Biostimulant%20Series.jpg", Icon: Flower2Icon },
  { name: "Biofertilizers", href: "/products?category=Biofertilizers", image: "/images/Biofertilizers.jpg", Icon: LeafIcon },
  { name: "Biopesticides", href: "/products?category=Biopesticides", image: "/images/Biopesticides.jpg", Icon: BugIcon },
  { name: "Adjuvant", href: "/products?category=Adjuvant", image: "/images/Adjuvant.jpg", Icon: DropletsIcon },
  { name: "Insecticides & Pesticides", href: "/products?category=Insecticides%20%26%20Pesticides", image: "/images/Insecticides%20%26%20Pesticides.jpg", Icon: ShieldIcon },
];

function getVisibleCount(width: number) {
  if (width < 768) return 1;
  if (width < 1024) return 2;
  return 4;
}

export default function ProductCategories() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(4);
  const [reduceMotion, setReduceMotion] = useState(false);

  const maxIndex = Math.max(0, categories.length - visible);
  const activeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setVisible(getVisibleCount(window.innerWidth));
      setReduceMotion(mq.matches);
    };
    sync();
    window.addEventListener("resize", sync);
    mq.addEventListener("change", sync);
    return () => {
      window.removeEventListener("resize", sync);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      setIndex(Math.min(maxIndex, Math.max(0, nextIndex)));
    },
    [maxIndex],
  );

  const canPrev = activeIndex > 0;
  const canNext = activeIndex < maxIndex;
  const stepPercent = 100 / visible;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const nodes = section.querySelectorAll(".reveal:not(.in)");
    if (reduceMotion) {
      nodes.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );
    nodes.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[var(--cream)]"
      aria-label="Product categories"
    >
      <div className="mx-auto w-full max-w-[1600px] px-6 py-20 md:px-10 md:py-24">
        <div className="reveal flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">
              Harvests Built on Innovation
            </p>
            <h2 className="mt-5 max-w-[980px] font-heading text-[clamp(2.2rem,5.5vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
              A portfolio built for{" "}
              <span className="brand-gradient-text">every field</span>
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#355445]">
              A portfolio of advanced agricultural technologies, carefully
              developed to strengthen crop performance, improve productivity, and
              support sustainable farming outcomes.
            </p>
            <div className="mt-8">
              <Link
                href="/products"
                className="inline-flex items-center gap-3 text-base font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                Browse all products
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous categories"
              onClick={() => goTo(activeIndex - 1)}
              disabled={!canPrev}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white text-[var(--ink)] transition-colors hover:bg-[var(--deep)] hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next categories"
              onClick={() => goTo(activeIndex + 1)}
              disabled={!canNext}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white text-[var(--ink)] transition-colors hover:bg-[var(--deep)] hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-12 overflow-hidden" aria-label="Product categories slider">
          <div
            className="flex"
            style={{
              transform: `translate3d(-${activeIndex * stepPercent}%, 0, 0)`,
              transition: reduceMotion
                ? "none"
                : "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {categories.map((category) => (
              <div
                key={category.name}
                className="shrink-0 px-3"
                style={{ width: `${stepPercent}%` }}
              >
                <Link
                  href={category.href}
                  className="pc-card group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  <div className="pc-art">
                    <div className="pc-photo">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        sizes="220px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <span className="pc-icon" aria-hidden="true">
                      <category.Icon width={24} height={24} />
                    </span>
                  </div>
                  <div className="mt-4 text-center">
                    <h3 className="font-heading text-[1.65rem] font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                      {category.name}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-[0.82rem] font-bold tracking-[0.12em] text-[var(--mid)] uppercase">
                      Explore Products <ArrowUpRightIcon width={14} height={14} />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
