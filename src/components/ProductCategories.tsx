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
  if (width < 1100) return 2;
  return 3;
}

export default function ProductCategories() {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"even" | "odd">("even");
  const [visible, setVisible] = useState(3);
  const [isDesktop, setIsDesktop] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [mobileCanPrev, setMobileCanPrev] = useState(false);
  const [mobileCanNext, setMobileCanNext] = useState(true);
  const indexRef = useRef(0);

  const maxIndex = Math.max(0, categories.length - visible);
  const safeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const w = window.innerWidth;
      setVisible(getVisibleCount(w));
      setIsDesktop(w >= 768);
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

  useEffect(() => {
    indexRef.current = Math.min(index, maxIndex);
  }, [index, maxIndex]);

  const clampIndex = useCallback(
    (value: number) => Math.min(maxIndex, Math.max(0, value)),
    [maxIndex],
  );

  useEffect(() => {
    if (!isDesktop || reduceMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      const next = Math.round(progress * maxIndex);
      if (next !== indexRef.current) {
        setMode((m) => (m === "even" ? "odd" : "even"));
        setIndex(next);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [isDesktop, reduceMotion, maxIndex]);

  const scrollSectionToIndex = useCallback(
    (nextIndex: number) => {
      const section = sectionRef.current;
      if (!section) return;
      const total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const progress = maxIndex === 0 ? 0 : nextIndex / maxIndex;
      const top =
        section.getBoundingClientRect().top + window.scrollY + progress * total;
      window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    },
    [maxIndex, reduceMotion],
  );

  const goTo = (nextIndex: number) => {
    const clamped = clampIndex(nextIndex);
    if (clamped === index) {
      if (isDesktop && !reduceMotion) scrollSectionToIndex(clamped);
      return;
    }
    setMode((m) => (m === "even" ? "odd" : "even"));
    setIndex(clamped);
    if (isDesktop && !reduceMotion) scrollSectionToIndex(clamped);
  };

  const updateMobileButtons = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    setMobileCanPrev(el.scrollLeft > 8);
    setMobileCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    if (isDesktop && !reduceMotion) return;
    updateMobileButtons();
    const el = mobileTrackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateMobileButtons, { passive: true });
    window.addEventListener("resize", updateMobileButtons);
    return () => {
      el.removeEventListener("scroll", updateMobileButtons);
      window.removeEventListener("resize", updateMobileButtons);
    };
  }, [isDesktop, reduceMotion]);

  const scrollMobileByCard = (dir: number) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({
      left: dir * amount,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const activeIndex = safeIndex;
  const canPrev = activeIndex > 0;
  const canNext = activeIndex < maxIndex;
  const desktopActive = isDesktop && !reduceMotion;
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
  }, [desktopActive, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[var(--cream)]"
      style={
        desktopActive
          ? { height: `${Math.max(220, (maxIndex + 1) * 68)}vh` }
          : undefined
      }
      aria-label="Product categories"
    >
      <div
        className={
          desktopActive
            ? "sticky top-0 flex min-h-screen items-center overflow-hidden"
            : ""
        }
      >
        <div
          className={`mx-auto w-full max-w-[1600px] px-6 md:px-10 ${
            desktopActive ? "py-8 md:py-10" : "py-20 md:py-24"
          }`}
        >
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
              <div className={desktopActive ? "mt-5" : "mt-8"}>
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
                onClick={() =>
                  desktopActive ? goTo(activeIndex - 1) : scrollMobileByCard(-1)
                }
                disabled={desktopActive ? !canPrev : !mobileCanPrev}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white text-[var(--ink)] transition-colors hover:bg-[var(--deep)] hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next categories"
                onClick={() =>
                  desktopActive ? goTo(activeIndex + 1) : scrollMobileByCard(1)
                }
                disabled={desktopActive ? !canNext : !mobileCanNext}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white text-[var(--ink)] transition-colors hover:bg-[var(--deep)] hover:text-white disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          {desktopActive ? (
            <div className="mt-8 overflow-hidden" aria-live="polite">
              <div
                className="flex"
                style={{
                  transform: `translate3d(-${activeIndex * stepPercent}%, 0, 0)`,
                  transition: "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {categories.map((category, i) => {
                  const isEven = (i + 1) % 2 === 0;
                  const tall = mode === "even" ? !isEven : isEven;
                  return (
                    <div
                      key={category.name}
                      className="shrink-0 px-3"
                      style={{ width: `${stepPercent}%` }}
                    >
                      <Link
                        href={category.href}
                        className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                      >
                        <div
                          className="relative overflow-hidden rounded-[6px] bg-[#E9F1E4]"
                          style={{
                            height: tall ? "clamp(13rem, 34vh, 26.5rem)" : "clamp(10rem, 24vh, 20rem)",
                            transition:
                              "height 800ms cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        >
                          <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            sizes="(max-width: 1100px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2a1d]/20 via-transparent to-transparent" />
                        </div>
                        <div className="mt-5">
                          <h3 className="font-heading text-[1.65rem] font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                            {category.name}
                          </h3>
                          <span className="mt-3 inline-flex items-center gap-2 text-[0.82rem] font-bold tracking-[0.12em] text-[var(--mid)] uppercase">
                            Explore Products <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 inline h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                          </span>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 flex items-center gap-3">
                {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to product group ${i + 1}`}
                    aria-current={i === activeIndex ? "true" : undefined}
                    onClick={() => goTo(i)}
                    className="h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                    style={{
                      width: i === activeIndex ? "2rem" : "0.625rem",
                      backgroundColor:
                        i === activeIndex ? "var(--deep)" : "rgba(14,59,42,0.22)",
                    }}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div
              ref={mobileTrackRef}
              className="mt-12 flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
              tabIndex={0}
              aria-label="Product categories slider"
            >
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="group reveal w-[82%] flex-none snap-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)] sm:w-[320px]"
                >
                  <div className="relative h-[320px] overflow-hidden rounded-[6px] bg-[#E9F1E4]">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 640px) 82vw, 320px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2a1d]/20 via-transparent to-transparent" />
                  </div>
                  <div className="mt-6">
                    <h3 className="font-heading text-[1.65rem] font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                      {category.name}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-[0.82rem] font-bold tracking-[0.12em] text-[var(--mid)] uppercase">
                      Explore Products <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 inline h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}






