"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type Category = {
  name: string;
  href: string;
  image: string;
};

const categories: Category[] = [
  { name: "Micronutrient Fertilisers", href: "/products?category=Micronutrient%20Fertilisers", image: "/images/Micronutrient%20Fertilisers.jpg" },
  { name: "Beneficial Elemental Fertiliser", href: "/products?category=Beneficial%20Elemental%20Fertiliser", image: "/images/Beneficial%20Elemental%20Fertiliser.jpg" },
  { name: "Speciality NPK and Micronutrient Fertilizer", href: "/products?category=Speciality%20NPK%20and%20Micronutrient%20Fertilizer", image: "/images/Speciality%20NPK%20and%20Micronutrient%20Fertilizer.jpg" },
  { name: "Nutrient Based Plant Protector", href: "/products?category=Nutrient%20Based%20Plant%20Protector", image: "/images/Nutrient%20Based%20Plant%20Protector.jpg" },
  { name: "Biostimulant Series", href: "/products?category=Biostimulant%20Series", image: "/images/Biostimulant%20Series.jpg" },
  { name: "Biofertilizers", href: "/products?category=Biofertilizers", image: "/images/Biofertilizers.jpg" },
  { name: "Biopesticides", href: "/products?category=Biopesticides", image: "/images/Biopesticides.jpg" },
  { name: "Adjuvant", href: "/products?category=Adjuvant", image: "/images/Adjuvant.jpg" },
  { name: "Insecticides & Pesticides", href: "/products?category=Insecticides%20%26%20Pesticides", image: "/images/Insecticides%20%26%20Pesticides.jpg" },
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
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-full bg-[#E9F1E4] ring-1 ring-[#0e3b2a]/10 sm:max-w-[220px]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="220px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 text-center">
                    <h3 className="font-heading text-[1.65rem] font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                      {category.name}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-[0.82rem] font-bold tracking-[0.12em] text-[var(--mid)] uppercase">
                      Explore Products <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 inline h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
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
