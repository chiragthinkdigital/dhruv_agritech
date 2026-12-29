"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const FERROKOPA_IMAGE =
  "/media/products/catalogue/neofert-ferrokopa-npk-00-42-47-fe2-8.webp";
const CROP_TECH_IMAGE = "/images/Crop Nutrition Technologies.png";
const FERROKOPA_HREF =
  "/products?q=" + encodeURIComponent("NEOFERT Ferrokopa");

const ELEMENTS = [
  {
    symbol: "Zn",
    atomic: 30,
    name: "Zinc",
    percent: 12,
    productName: "NEOFERT Zn-EDTA 12%",
    image: "/media/elements/zn.webp",
    credit: "Alchemist-hp",
    license: "FAL",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Zinc_fragment_sublimed_and_1cm3_cube.jpg",
    href: "/products?q=" + encodeURIComponent("NEOFERT Zn-EDTA 12%"),
  },
  {
    symbol: "Fe",
    atomic: 26,
    name: "Iron",
    percent: 12,
    productName: "NEOFERT Fe-EDTA 12%",
    image: "/media/elements/fe.webp",
    credit: "Alchemist-hp",
    license: "FAL",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Iron_electrolytic_and_1cm3_cube.jpg",
    href: "/products?q=" + encodeURIComponent("NEOFERT Fe-EDTA 12%"),
  },
  {
    symbol: "Ca",
    atomic: 20,
    name: "Calcium",
    percent: 9,
    productName: "FertiCrop Ca-EDTA 9%",
    image: "/media/elements/ca.webp",
    credit: "范皓程",
    license: "CC BY 4.0",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Calcium_crystals_in_ampoule_cropped.jpg",
    href: "/products?q=" + encodeURIComponent("FertiCrop Ca-EDTA 9%"),
  },
  {
    symbol: "Mg",
    atomic: 12,
    name: "Magnesium",
    percent: 5,
    productName: "FertiCrop Mg-EDTA 5%",
    image: "/media/elements/mg.webp",
    credit: "Mark Fergus, CSIRO",
    license: "CC BY 3.0",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_2893_Crystalised_magnesium.jpg",
    href: "/products?q=" + encodeURIComponent("FertiCrop Mg-EDTA 5%"),
  },
  {
    symbol: "Cu",
    atomic: 29,
    name: "Copper",
    percent: 12,
    productName: "FertiCrop Cu-EDTA 12%",
    image: "/media/elements/cu.webp",
    credit: "Jonathan Zander (Digon3)",
    license: "CC BY-SA 3.0",
    sourcePage: "https://commons.wikimedia.org/wiki/File:NatCopper.jpg",
    href: "/products?q=" + encodeURIComponent("FertiCrop Cu-EDTA 12%"),
  },
  {
    symbol: "Mn",
    atomic: 25,
    name: "Manganese",
    percent: 10,
    productName: "FertiCrop Mn-EDTA 10%",
    image: "/media/elements/mn.webp",
    credit: "Alchemist-hp",
    license: "FAL",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Manganese_electrolytic_and_1cm3_cube.jpg",
    href: "/products?q=" + encodeURIComponent("FertiCrop Mn-EDTA 10%"),
  },
];

const ORBIT_POS = [
  { x: 50, y: 17 },
  { x: 80.31, y: 33.5 },
  { x: 80.31, y: 66.5 },
  { x: 50, y: 83 },
  { x: 19.69, y: 66.5 },
  { x: 19.69, y: 33.5 },
];

export default function TechnologyPlatforms() {
  const sectionRef = useRef<HTMLElement>(null);
  const card1InnerRef = useRef<HTMLDivElement>(null);
  const card1ShadeRef = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);
  const [previewIdx, setPreviewIdx] = useState(0);
  const preview = ELEMENTS[previewIdx];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let lastScale = "";
    let lastShade = "";
    const platCur = new Map<HTMLElement, number>();

    const clearPlatFloat = () => {
      sectionRef.current
        ?.querySelectorAll<HTMLElement>("[data-plat-float]")
        .forEach((el) => {
          el.style.transform = "";
        });
      platCur.clear();
    };

    const update = () => {
      raf = 0;
      const section = sectionRef.current;
      const card1 = card1InnerRef.current;
      const card2 = card2Ref.current;
      if (!section || !card1 || !card2) return;

      const sectionRect = section.getBoundingClientRect();
      const progress =
        sectionRect.height > 0
          ? Math.min(
              1,
              Math.max(
                0,
                (window.innerHeight * 0.65 - sectionRect.top) /
                  (sectionRect.height * 0.7),
              ),
            )
          : 0;
      if (meterRef.current) {
        meterRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (window.innerWidth < 1024 || mq.matches) {
        if (lastScale) {
          card1.style.transform = "";
          lastScale = "";
        }
        if (lastShade) {
          if (card1ShadeRef.current) card1ShadeRef.current.style.opacity = "0";
          lastShade = "";
        }
        if (mq.matches) {
          clearPlatFloat();
        } else {
          const vh = window.innerHeight || 1;
          let settling = false;
          const targets: Array<[HTMLElement, number]> = [];
          section.querySelectorAll<HTMLElement>("[data-plat-float]").forEach((el) => {
            const host = el.parentElement || el;
            const r = host.getBoundingClientRect();
            if (r.bottom < -100 || r.top > vh + 100) return;
            const t = Math.min(
              1,
              Math.max(-1, (vh * 0.5 - (r.top + r.height * 0.5)) / (vh * 0.75)),
            );
            const prev = platCur.get(el) ?? t;
            const next = prev + (t - prev) * 0.14;
            const done = Math.abs(t - next) < 0.004;
            if (!done) settling = true;
            targets.push([el, done ? t : next]);
          });
          targets.forEach(([el, v]) => {
            platCur.set(el, v);
            const speed = parseFloat(el.dataset.speed || "1") || 1;
            el.style.transform = `translate3d(0, ${(v * -28 * speed).toFixed(1)}px, 0)`;
          });
          if (settling) raf = requestAnimationFrame(update);
        }
        return;
      }

      clearPlatFloat();

      const startTop = window.innerHeight * 0.82;
      const endTop = 150;
      const c2Top = card2.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, (startTop - c2Top) / (startTop - endTop)));
      const eased = t * t * (3 - 2 * t);
      const nextScale = `scale(${(1 - eased * 0.05).toFixed(4)})`;
      const nextShade = (eased * 0.16).toFixed(3);
      if (nextScale !== lastScale) {
        card1.style.transform = nextScale;
        lastScale = nextScale;
      }
      if (nextShade !== lastShade && card1ShadeRef.current) {
        card1ShadeRef.current.style.opacity = nextShade;
        lastShade = nextShade;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="technology-platforms"
      className="relative scroll-mt-24 overflow-x-clip bg-[#0d2a1c] px-5 pt-12 pb-20 md:px-[72px] md:pb-28 lg:pt-10"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,rgba(142,212,98,0.1),transparent_75%)]" />
      <div className="relative mx-auto max-w-[1240px] lg:grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12 xl:gap-16">
        <div>
          <div className="lg:sticky lg:top-28">
            <p className="font-sans text-[12px] font-bold tracking-[0.22em] text-[#b5e05a] uppercase md:text-[14px]">
              Technology Platforms
            </p>
            <h2 className="mt-4 font-heading text-[34px] font-medium leading-[1.08] tracking-[-0.03em] md:text-[46px]">
              <span className="block text-white">Two platforms.</span>
              <span className="block text-[#b5e05a]">Built for the field.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/65 md:text-base">
              From NEOFERT CBP and Ferrokopa technology to EDTA-chelated trace
              elements, explore the platforms behind the Dhruv crop nutrition range.
            </p>

            <div className="mt-8 hidden space-y-3 lg:block">
              {[
                { num: "01", title: "CBP Technology", sub: "Ferrokopa · NPK 00:42:47 + Fe 2.8%" },
                { num: "02", title: "Chelated Micronutrients", sub: "6 EDTA-chelated trace elements" },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex items-center gap-4 rounded-2xl bg-white/[0.04] px-4 py-3 ring-1 ring-white/10"
                >
                  <span className="font-heading text-xl font-semibold text-[#b5e05a] tabular-nums">
                    {item.num}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-white/50">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 hidden items-center gap-4 lg:flex">
              <div className="h-1 w-28 overflow-hidden rounded-full bg-white/12">
                <div
                  ref={meterRef}
                  className="h-full w-full origin-left rounded-full bg-[#b5e05a]"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
              <p className="text-xs font-semibold tracking-[0.12em] text-white/45 uppercase">
                Scroll to stack platforms
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-10 lg:mt-0">
          {/* CARD 1: Lime CBP platform (outer sticky never transformed) */}
          <article className="tech-plat-card-1 relative z-10 origin-top lg:sticky">
            <div
              ref={card1InnerRef}
              className="relative origin-top overflow-hidden rounded-[30px] bg-[#b5e05a] text-[#0d2a1c] shadow-[0_20px_50px_rgba(5,22,14,0.18)] will-change-transform"
            >
              <div className="flex h-12 items-center justify-between border-b border-[#0d2a1c]/12 px-6 text-[11px] font-bold tracking-[0.16em] uppercase md:px-7">
                <span>01 · Platform</span>
                <span className="rounded-full bg-[#0d2a1c] px-3 py-1 text-[10px] tracking-[0.12em] text-[#b5e05a]">
                  NEOFERT CBP
                </span>
              </div>

              <div className="grid items-center gap-6 px-6 pt-6 pb-7 sm:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] md:px-7">
                <div>
                  <h3 className="font-heading text-[30px] font-medium leading-[1.08] tracking-[-0.025em] md:text-[36px]">
                    CBP Technology
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#0d2a1c]/85 md:text-[15.5px]">
                    Explore our NEOFERT CBP and Ferrokopa technology films, or
                    view the water-soluble Ferrokopa formulation for flowering
                    and fruiting stages.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href="#technology-films"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0d2a1c] px-5 py-2.5 text-xs font-bold tracking-[0.05em] text-white uppercase transition-colors hover:bg-[#163f2b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d2a1c]"
                    >
                      Watch technology films <span aria-hidden="true">↗</span>
                    </a>
                    <Link
                      href={FERROKOPA_HREF}
                      className="text-xs font-bold text-[#0d2a1c] underline decoration-[#0d2a1c]/40 underline-offset-4 transition-colors hover:decoration-[#0d2a1c] sm:text-[13px]"
                    >
                      NEOFERT Ferrokopa ↗
                    </Link>
                  </div>
                </div>

                <div className="relative mx-auto h-[210px] w-full max-w-[220px]">
                  <div
                    data-plat-float="true"
                    data-speed="-0.85"
                    className="absolute inset-0 will-change-transform"
                  >
                    <div className="absolute top-2 right-0 h-[178px] w-[116px] rotate-6 overflow-hidden rounded-2xl bg-white shadow-[0_14px_30px_rgba(13,42,28,0.18)] ring-1 ring-[#0d2a1c]/10">
                      <Image
                        src={CROP_TECH_IMAGE}
                        alt="Crop Nutrition Technologies overview"
                        fill
                        sizes="140px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div
                    data-plat-float="true"
                    data-speed="0.75"
                    className="absolute bottom-0 left-0 flex w-[136px] flex-col items-center rounded-2xl bg-[#f7faf3] px-3 pt-2 pb-2.5 shadow-[0_18px_36px_rgba(13,42,28,0.22)] ring-1 ring-[#0d2a1c]/10 will-change-transform"
                  >
                    <div className="relative h-32 w-full">
                      <Image
                        src={FERROKOPA_IMAGE}
                        alt="NEOFERT Ferrokopa product pack"
                        fill
                        sizes="140px"
                        className="object-contain drop-shadow-[0_10px_14px_rgba(13,42,28,0.16)]"
                      />
                    </div>
                    <p className="mt-1 text-center text-[10px] font-bold tracking-[0.06em] text-[#0d2a1c] uppercase">
                      00:42:47 + Fe 2.8%
                    </p>
                  </div>
                </div>
              </div>
              <div
                ref={card1ShadeRef}
                className="pointer-events-none absolute inset-0 bg-[#0d2a1c] opacity-0"
                aria-hidden="true"
              />
            </div>
          </article>

          {/* Scroll space between cards (flow spacer, not margin on sticky card) */}
          <div aria-hidden="true" className="h-6 lg:h-[42vh] xl:h-[44vh]" />

          {/* CARD 2: Cream Chelated micronutrients — interactive element explorer */}
          <article
            ref={card2Ref}
            className="tech-plat-card-2 relative z-20 rounded-[30px] bg-[#f7faf3] text-[#0d2a1c] shadow-[0_24px_60px_rgba(5,22,14,0.32)] ring-1 ring-[#0d2a1c]/8 lg:sticky lg:shadow-[0_-18px_48px_rgba(5,22,14,0.32)]"
          >
            <div className="tech-plat-card-2-pad px-5 py-5 sm:px-6 sm:py-6">
              <div className="flex items-center justify-between gap-3 text-[10px] font-bold tracking-[0.16em] uppercase md:text-[11px]">
                <span className="text-[var(--mid)]">02 · Platform</span>
                <span className="rounded-full bg-[#e3efd8] px-2.5 py-1 text-[#0d2a1c]">
                  EDTA-chelated
                </span>
              </div>
              <h3 className="tech-plat-card-2-title mt-2 font-heading text-[26px] font-medium leading-[1.12] tracking-[-0.02em] md:text-[30px]">
                Chelated micronutrients
              </h3>
              <p className="tech-plat-card-2-sub mt-1.5 text-[13px] leading-relaxed text-[#355445] md:text-[14px]">
                Six trace elements held in an EDTA chelation ring. Hover or tap
                to preview, click to view.
              </p>

              {/* Radial chelation orbit (no grid) */}
              <div className="tech-el-orbit-wrap relative mt-3">
                <div
                  className="tech-el-orbit-stage relative mx-auto w-full max-w-[640px]"
                  role="group"
                  aria-label="Six chelated micronutrient elements"
                >
                  {/* Bond spokes and orbital rings behind nodes */}
                  <svg
                    viewBox="0 0 1000 1000"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <ellipse
                      cx="500"
                      cy="500"
                      rx="350"
                      ry="330"
                      fill="none"
                      stroke="#1e7a4f"
                      strokeOpacity="0.22"
                      strokeWidth="1.4"
                      strokeDasharray="5 7"
                      vectorEffect="non-scaling-stroke"
                    />
                    <ellipse
                      cx="500"
                      cy="500"
                      rx="440"
                      ry="420"
                      fill="none"
                      stroke="#1e7a4f"
                      strokeOpacity="0.1"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                    {ORBIT_POS.map((p, i) => (
                      <line
                        key={ELEMENTS[i].symbol}
                        x1="500"
                        y1="500"
                        x2={p.x * 10}
                        y2={p.y * 10}
                        stroke={previewIdx === i ? "#0d2a1c" : "#1e7a4f"}
                        strokeOpacity={previewIdx === i ? "0.65" : "0.22"}
                        strokeWidth={previewIdx === i ? "2" : "1.2"}
                        strokeDasharray={previewIdx === i ? undefined : "4 6"}
                        vectorEffect="non-scaling-stroke"
                      />
                    ))}
                  </svg>

                  {/* Central EDTA chelation hub */}
                  <div
                    aria-hidden="true"
                    className="tech-el-hub absolute left-1/2 top-1/2 flex select-none flex-col items-center justify-center rounded-full bg-[#0d2a1c] text-center shadow-[0_18px_38px_rgba(13,42,28,0.24)] ring-4 ring-white"
                  >
                    <span className="tech-element-spin pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-[#1e7a4f]/45" />
                    <span className="font-heading text-sm font-semibold tracking-[0.06em] text-[#b5e05a] sm:text-base">
                      EDTA
                    </span>
                    <span className="mt-0.5 text-[8px] font-bold tracking-[0.14em] text-white/60 uppercase">
                      Chelate
                    </span>
                  </div>

                  {/* 6 orbiting element medallions — direct links to products */}
                  {ELEMENTS.map((el, i) => {
                    const p = ORBIT_POS[i];
                    const isHi = previewIdx === i;
                    return (
                      <div
                        key={el.symbol}
                        className="tech-el-orbit-node absolute z-10 flex flex-col items-center"
                        style={{ left: `${p.x}%`, top: `${p.y}%` }}
                      >
                        <Link
                          href={el.href}
                          title={`${el.productName} · Photo: ${el.credit} (${el.license})`}
                          aria-label={`${el.name} (${el.symbol}), ${el.percent}% EDTA — view ${el.productName}`}
                          onMouseEnter={() => setPreviewIdx(i)}
                          onFocus={() => setPreviewIdx(i)}
                          onTouchStart={() => setPreviewIdx(i)}
                          className="tech-orbit-float flex flex-col items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                          style={{ animationDelay: `${-i * 1.1}s` }}
                        >
                          <div className="relative flex items-center justify-center">
                            <span
                              className={`tech-el-medallion relative block overflow-hidden rounded-full bg-white transition-shadow duration-300 ${
                                isHi
                                  ? "ring-[3px] ring-[var(--mid)] shadow-[0_14px_28px_rgba(30,122,79,0.26)]"
                                  : "ring-2 ring-white shadow-[0_10px_24px_rgba(13,42,28,0.14)]"
                              }`}
                            >
                              <Image
                                src={el.image}
                                alt={`${el.name} (${el.symbol}) pure element sample`}
                                fill
                                sizes="110px"
                                className="object-cover"
                              />
                            </span>
                            <span
                              className={`absolute -right-1.5 -top-1.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold tabular-nums shadow ring-2 ring-[#f7faf3] ${
                                isHi ? "bg-[var(--mid)] text-white" : "bg-white text-[var(--mid)]"
                              }`}
                            >
                              {el.atomic}
                            </span>
                          </div>

                          <span
                            className={`tech-el-node-label mt-1.5 flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold leading-none shadow-sm transition-colors duration-300 ${
                              isHi
                                ? "bg-[var(--mid)] text-white"
                                : "bg-white text-[var(--ink)] ring-1 ring-[#0d2a1c]/10"
                            }`}
                          >
                            <span>{el.symbol}</span>
                            <span className="opacity-60">·</span>
                            <span className="tabular-nums">{el.percent}%</span>
                          </span>
                        </Link>
                      </div>
                    );
                  })}
                </div>

                {/* Live readout + direct product CTA */}
                <div className="tech-el-readout mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#0d2a1c]/10 pt-3">
                  <div key={preview.symbol} className="tech-el-swap min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-[var(--mid)] uppercase">
                      {preview.name} · {preview.percent}% EDTA
                    </p>
                    <p className="mt-0.5 truncate text-[13px] font-semibold text-[var(--ink)] sm:text-sm">
                      {preview.productName}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={preview.href}
                      aria-label={`View ${preview.productName}`}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-full bg-[#0d2a1c] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1e7a4f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                    >
                      <span>View product</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                    <Link
                      href="/products?category=Micronutrient%20Fertilisers"
                      className="text-xs font-bold text-[var(--mid)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--ink)] hover:decoration-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                    >
                      All 6 ↗
                    </Link>
                  </div>
                </div>

                <p className="mt-2 text-[8.5px] leading-snug text-[#4b6b58]/85">
                  Photos (Wikimedia Commons): Alchemist-hp (Zn, Fe, Mn · FAL), 范皓程 (Ca · CC BY 4.0), Mark Fergus/CSIRO (Mg · CC BY 3.0), J. Zander (Cu · CC BY-SA 3.0).
                </p>
              </div>
            </div>
          </article>

          {/* Hold space so both cards stay stacked before releasing */}
          <div aria-hidden="true" className="hidden lg:block lg:h-[32vh]" />
        </div>
      </div>
    </section>
  );
}
