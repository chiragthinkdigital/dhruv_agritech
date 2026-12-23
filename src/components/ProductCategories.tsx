"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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
  const [active, setActive] = useState(0);
  const current = categories[active];

  return (
    <section
      className="bg-[var(--cream)] px-6 py-20 md:px-10 md:py-28"
      aria-label="Product categories"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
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
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-3 self-start text-base font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)] lg:self-end"
          >
            Browse all products
            <span aria-hidden="true" className="text-lg leading-none">
              →
            </span>
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-16">
          <div className="reveal order-2 lg:order-1">
            <div className="divide-y divide-[#0e3b2a]/10 border-y border-[#0e3b2a]/10">
              {categories.map((category, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={category.name}
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-start gap-4 py-4 text-left transition-colors duration-300 sm:items-center sm:gap-6 sm:py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)] ${
                      isActive
                        ? "text-[var(--ink)]"
                        : "text-[#355445] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span
                      className={`pt-0.5 font-sans text-[12px] font-semibold tracking-[0.18em] transition-colors duration-300 sm:pt-0 ${
                        isActive ? "text-[var(--mid)]" : "text-[#6a8275]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-heading text-[1.1rem] font-medium leading-snug tracking-[-0.01em] transition-transform duration-300 sm:text-[1.25rem] ${
                        isActive ? "translate-x-1" : "group-hover:translate-x-1"
                      }`}
                    >
                      {category.name}
                    </span>
                    <span
                      className={`mt-1 inline-flex h-9 w-9 flex-none items-center justify-center rounded-full border transition-all duration-300 sm:mt-0 ${
                        isActive
                          ? "border-[var(--deep)] bg-[var(--deep)] text-white"
                          : "border-[#0e3b2a]/15 text-[var(--deep)] group-hover:border-[var(--deep)]/40"
                      }`}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="reveal order-1 lg:order-2">
            <Link
              href={current.href}
              className="group relative block overflow-hidden rounded-[10px] bg-[linear-gradient(180deg,#EDF5E8_0%,#DCEBD8_100%)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_35%,rgba(255,255,255,0.9),transparent_75%)]" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-[#1e7a4f]/10" />
              <div className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full border border-[#1e7a4f]/10" />

              <div className="absolute left-6 top-6 z-10 sm:left-8 sm:top-8">
                <span className="inline-flex items-center rounded-full border border-[#0e3b2a]/10 bg-white/75 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-[var(--deep)] uppercase backdrop-blur-sm">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(categories.length).padStart(2, "0")}
                </span>
              </div>

              <div className="relative flex min-h-[340px] items-end justify-center px-8 pb-8 pt-20 sm:min-h-[440px] sm:px-12 sm:pb-10 sm:pt-24 lg:min-h-[560px]">
                <Image
                  key={current.image}
                  src={current.image}
                  alt={current.name}
                  width={520}
                  height={680}
                  priority={active === 0}
                  className="preloader-word h-auto max-h-[260px] w-auto max-w-full object-contain drop-shadow-[0_24px_40px_rgba(14,59,42,0.18)] transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:max-h-[340px] lg:max-h-[420px]"
                />
              </div>

              <div className="relative flex items-end justify-between gap-6 border-t border-[#0e3b2a]/10 bg-white/35 px-6 py-5 backdrop-blur-[2px] sm:px-8 sm:py-6">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">
                    Category
                  </p>
                  <h3 className="mt-2 font-heading text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[1.85rem]">
                    {current.name}
                  </h3>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold tracking-[0.08em] text-[var(--deep)] uppercase">
                  Explore
                  <span
                    aria-hidden="true"
                    className="text-lg leading-none transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
