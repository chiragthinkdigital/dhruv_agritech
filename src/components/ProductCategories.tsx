"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const categories = [
  {
    name: "Micronutrient Fertilisers",
    image: "/media/home-category-carousel/protinate.webp",
    href: "/products?category=Micronutrient%20Fertilisers",
  },
  {
    name: "Beneficial Elemental Fertiliser",
    image: "/media/home-category-carousel/beeosa.webp",
    href: "/products?category=Beneficial%20Elemental%20Fertiliser",
  },
  {
    name: "Speciality NPK and Micronutrient Fertilizer",
    image: "/media/home-category-carousel/ferrokopa.webp",
    href: "/products?category=Speciality%20NPK%20and%20Micronutrient%20Fertilizer",
  },
  {
    name: "Nutrient Based Plant Protector",
    image: "/media/home-category-carousel/xantho.webp",
    href: "/products?category=Nutrient%20Based%20Plant%20Protector",
  },
  {
    name: "Biostimulant Series",
    image: "/media/home-category-carousel/tripower.webp",
    href: "/products?category=Biostimulant%20Series",
  },
  {
    name: "Biofertilizers",
    image: "/media/home-category-carousel/mycogold.webp",
    href: "/products?category=Biofertilizers",
  },
  {
    name: "Biopesticides",
    image: "/media/home-category-carousel/himeta.webp",
    href: "/products?category=Biopesticides",
  },
  {
    name: "Adjuvant",
    image: "/media/home-category-carousel/distributor.webp",
    href: "/products?category=Adjuvant",
  },
  {
    name: "Insecticides & Pesticides",
    image: "/media/home-category-carousel/corasuper.webp",
    href: "/products?category=Insecticides%20%26%20Pesticides",
  },
];

export default function ProductCategories() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollByCard = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 420);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section className="bg-[var(--cream)] px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1600px]">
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
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous categories"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white text-[var(--ink)] transition-colors hover:bg-[var(--deep)] hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              aria-label="Next categories"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white text-[var(--ink)] transition-colors hover:bg-[var(--deep)] hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="mt-12 flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          aria-label="Product categories"
        >
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group reveal w-[280px] flex-none rounded-[32px] bg-white p-5 shadow-[0_20px_50px_rgba(14,59,42,0.08)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)] sm:w-[320px]"
            >
              <div className="flex h-[280px] items-center justify-center rounded-[24px] bg-[linear-gradient(180deg,#F7FAF1,#EEF6EA)] p-6">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={320}
                  height={420}
                  className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-6 min-h-[3.5rem] font-heading text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {category.name}
              </h3>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold tracking-[0.08em] text-[var(--mid)] uppercase">
                Explore Products <span aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="reveal mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 text-base font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
          >
            Browse all products <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
