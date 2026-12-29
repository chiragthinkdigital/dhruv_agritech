"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const HEADER_OFFSET = 96;
const BOTTLE_SRC = "/media/product-hero/distributor.webp";
const DISTRIBUTOR_HREF =
  "/products?q=" + encodeURIComponent("NEOFERT Distributor");

const CHAPTERS = [
  { id: "science", number: "01", label: "Science", p: 0 },
  { id: "distributor", number: "02", label: "Distributor", p: 0.42 },
  { id: "platforms", number: "03", label: "Platforms", p: 0.88 },
];

const BOTTLE_KNOTS: { p: number; v: number[] }[] = [
  { p: 0, v: [0.75, 0.53, 1.0, 0, 0] },
  { p: 0.2, v: [0.72, 0.5, 1.05, -4, 8] },
  { p: 0.38, v: [0.27, 0.52, 1.08, -6, -12] },
  { p: 0.56, v: [0.25, 0.5, 1.04, 2, 6] },
  { p: 0.76, v: [0.19, 0.5, 0.88, 5, 0] },
  { p: 1, v: [0.18, 0.48, 0.86, 2, -6] },
];

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function range(p: number, start: number, end: number) {
  return clamp01((p - start) / (end - start));
}

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function hermiteSpline(knots: { p: number; v: number[] }[], t: number): number[] {
  const n = knots.length;
  let i = 0;
  while (i < n - 2 && t > knots[i + 1].p) i++;
  const k0 = knots[Math.max(0, i - 1)];
  const k1 = knots[i];
  const k2 = knots[i + 1];
  const k3 = knots[Math.min(n - 1, i + 2)];
  const dt = k2.p - k1.p || 1;
  const u = clamp01((t - k1.p) / dt);
  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;
  return k1.v.map((_, k) => {
    const m1 = ((k2.v[k] - k0.v[k]) / (k2.p - k0.p || 1)) * dt;
    const m2 = ((k3.v[k] - k1.v[k]) / (k3.p - k1.p || 1)) * dt;
    return h00 * k1.v[k] + h10 * m1 + h01 * k2.v[k] + h11 * m2;
  });
}

function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeroCopy() {
  return (
    <div className="tech-fade-up max-w-xl">
      <nav aria-label="Breadcrumb" className="text-xs text-white/55 sm:text-sm">
        <Link href="/" className="transition-colors hover:text-white">
          Home
        </Link>
        <span className="mx-2 text-white/30">/</span>
        <span className="text-white/85">Technology</span>
      </nav>
      <p className="tech-hero-eyebrow mt-4 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.2em] text-[#c8f169] uppercase sm:text-sm">
        <span className="h-px w-6 bg-[#c8f169]/70" aria-hidden="true" />
        Technology
      </p>
      <h1 className="tech-hero-title mt-3 font-heading text-[clamp(2.35rem,4.4vw,4.5rem)] font-medium leading-[0.97] tracking-[-0.04em] text-[#f7faf1]">
        Science that
        <span className="mt-1 block text-[#8ed462]">feeds the field.</span>
      </h1>
      <p className="tech-hero-desc mt-4 max-w-lg text-sm leading-relaxed text-white/72 sm:text-base lg:text-lg">
        Explore Dhruv&apos;s agricultural technology, crop nutrition product range
        and research capabilities&mdash;built to perform where it matters most.
      </p>
      <div className="tech-hero-actions mt-6 flex flex-wrap items-center gap-3">
        <a
          href="#technology-films"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-6 py-3 text-xs font-bold tracking-[0.05em] text-[#0b2a1d] uppercase transition-colors hover:bg-[#d8f57f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8f169]"
        >
          Watch technology films <ArrowIcon className="h-3.5 w-3.5" />
        </a>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold tracking-[0.05em] text-white uppercase transition-colors hover:border-white/60 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8f169]"
        >
          Explore products <ArrowIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="tech-hero-stats mt-6 grid grid-cols-3 gap-4 border-t border-white/12 pt-4 max-[400px]:hidden">
        {[
          { value: "CBP", label: "Technology platform" },
          { value: "500 ml", label: "Distributor pack" },
          { value: "All crops", label: "Field application" },
        ].map((item) => (
          <div key={item.label}>
            <p className="tech-hero-stat-val font-heading text-lg font-medium tracking-[-0.02em] text-[#f7faf1] sm:text-xl lg:text-2xl">
              {item.value}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/55 sm:text-xs">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DistributorEmblem() {
  return (
    <div className="relative h-full w-full select-none" aria-hidden="true">
      <div className="absolute inset-[14%] rounded-full bg-white/45 blur-2xl" />

      {/* Scroll-rotated outer ring + continuously rotating text rings */}
      <div
        data-flow-track="true"
        data-flow-kind="ring"
        className="absolute inset-0 will-change-transform"
      >
        <div className="tech-spin-slow absolute inset-[5%] rounded-full border-2 border-dashed border-[#0d2a1c]/25" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 260 260"
            className="tech-spin-reverse h-full w-auto shrink-0"
          >
          <defs>
            <path
              id="adjuvant-emblem-circle"
              d="M 130,130 m -102,0 a 102,102 0 1,1 204,0 a 102,102 0 1,1 -204,0"
            />
          </defs>
            <text
              fill="#0d2a1c"
              fontSize="12"
              fontWeight="700"
              letterSpacing="1.5"
              textLength="636"
              lengthAdjust="spacing"
            >
              <textPath href="#adjuvant-emblem-circle">
                SILICON ADJUVANT • STICKER • SPREADER • PENETRATOR •
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* Botanical sprig + dew droplet focal point (no pack repeat) */}
      <div
        data-flow-track="true"
        data-flow-kind="prop"
        data-speed="0.55"
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative flex h-[96px] w-[96px] items-center justify-center rounded-full bg-[#0d2a1c] shadow-[0_18px_36px_rgba(13,42,28,0.24)] ring-4 ring-white/45 sm:h-[108px] sm:w-[108px]">
          <Image
            src="/media/product-hero/sprig.webp"
            alt=""
            width={360}
            height={348}
            className="h-[74%] w-[74%] object-contain"
          />
          <div className="absolute -right-1 -bottom-1 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md ring-2 ring-[#b5e05a]">
            <Image
              src="/media/product-hero/dew.webp"
              alt=""
              width={303}
              height={286}
              className="h-6 w-6 object-contain"
            />
          </div>
        </div>
      </div>

      {/* Floating verified function tags */}
      {[
        { text: "Sticker", cls: "left-0 top-[6%]", delay: "0s" },
        { text: "Spreader", cls: "right-0 top-[43%]", delay: "-2s" },
        { text: "Penetrator", cls: "left-[2%] bottom-[3%]", delay: "-4s" },
      ].map((p) => (
        <span
          key={p.text}
          style={{ animationDelay: p.delay }}
          className={`tech-float absolute ${p.cls} rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#0d2a1c] shadow-[0_8px_18px_rgba(13,42,28,0.12)] ring-1 ring-[#0d2a1c]/10`}
        >
          {p.text}
        </span>
      ))}
    </div>
  );
}

function DistributorCopy() {
  return (
    <div>
      <p className="tech-dist-eyebrow text-xs font-bold tracking-[0.2em] text-[#0d2a1c] uppercase sm:text-sm">
        Explore Distributor
      </p>
      <h2 className="tech-dist-title mt-3 font-heading text-[clamp(1.95rem,3.35vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#0d2a1c]">
        Made for agriculture.
        <span className="block text-[#14532d]">Made to be understood.</span>
      </h2>
      <p className="tech-dist-desc mt-4 max-w-xl text-sm leading-relaxed text-[#0d2a1c]/85 sm:text-base">
        Silicon-based spray adjuvant used as a sticker, spreader and penetrator
        with crop sprays. Suitable for all crops.
      </p>

      <div className="tech-dist-metrics mt-6 grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {[
          { value: "500 ml", label: "Featured pack", sub: "5 ml – 1 L sizes" },
          { value: "0.25 ml/L", label: "Spray dosage", sub: "With crop sprays" },
          { value: "All crops", label: "Application", sub: "Spray or drip" },
        ].map((s, i) => (
          <div
            key={s.label}
            data-reveal-item="true"
            data-delay={`${i * 100}ms`}
            className="tech-dist-metric rounded-2xl bg-[#0d2a1c]/[0.07] p-3 ring-1 ring-[#0d2a1c]/10 sm:p-4"
          >
            <p className="font-heading text-base font-semibold tracking-[-0.025em] text-[#0d2a1c] sm:text-xl lg:text-2xl">
              {s.value}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[#0d2a1c]/85 sm:text-xs">
              {s.label}
            </p>
            <p className="mt-0.5 hidden text-[11px] text-[#0d2a1c]/60 sm:block">
              {s.sub}
            </p>
          </div>
        ))}
      </div>

      <p className="tech-dist-benefit mt-4 hidden max-w-lg text-xs leading-relaxed text-[#0d2a1c]/75 sm:block sm:text-sm">
        Helps the applied spray solution adhere to and spread across plant parts.
      </p>

      <div
        data-reveal-item="true"
        data-delay="180ms"
        className="tech-dist-actions mt-6 flex flex-wrap items-center gap-4"
      >
        <Link
          href={DISTRIBUTOR_HREF}
          className="inline-flex items-center gap-2 rounded-full bg-[#0d2a1c] px-6 py-3 text-xs font-bold tracking-[0.05em] text-[#f7faf3] uppercase transition-colors hover:bg-[#174633] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d2a1c]"
        >
          View Distributor product <ArrowIcon className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/about-us/manufacturing-and-research#research"
          className="text-xs font-bold text-[#0d2a1c] underline decoration-[#0d2a1c]/35 underline-offset-4 transition-colors hover:decoration-[#0d2a1c] sm:text-sm"
        >
          Our research ↗
        </Link>
      </div>
    </div>
  );
}

function PlatformsBridgeCopy() {
  return (
    <div className="text-white">
      <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#c8f169] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#c8f169]" aria-hidden="true" />
        Next · Technology Platforms
      </p>
      <h2 className="tech-bridge-title mt-3 font-heading text-[clamp(2rem,3.5vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em]">
        Practical technology,{" "}
        <span className="text-[#b5e05a]">built for crop performance.</span>
      </h2>

      <div className="tech-bridge-cards mt-6 grid gap-3.5 sm:grid-cols-2">
        <a
          href="#technology-platforms"
          data-reveal-item="true"
          data-delay="0ms"
          className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/12 transition-colors hover:bg-white/[0.1] hover:ring-[#b5e05a]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5e05a]"
        >
          <div>
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#b5e05a] uppercase">
              CBP platform
            </p>
            <p className="mt-1 font-heading text-base font-medium text-white sm:text-lg">
              CBP Technology
            </p>
            <p className="mt-1 text-xs text-white/60">Films & Ferrokopa</p>
          </div>
          <div className="relative h-16 w-14 shrink-0">
            <Image
              src="/media/products/catalogue/neofert-ferrokopa-npk-00-42-47-fe2-8.webp"
              alt="NEOFERT Ferrokopa pack"
              fill
              sizes="80px"
              className="object-contain transition-transform duration-300 group-hover:-translate-y-1"
            />
          </div>
        </a>

        <a
          href="#technology-platforms"
          data-reveal-item="true"
          data-delay="120ms"
          className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-white/12 transition-colors hover:bg-white/[0.1] hover:ring-[#b5e05a]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5e05a]"
        >
          <div>
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#b5e05a] uppercase">
              EDTA-chelated
            </p>
            <p className="mt-1 font-heading text-base font-medium text-white sm:text-lg">
              Micronutrients
            </p>
            <p className="mt-1 text-xs text-white/60">6 trace elements</p>
          </div>
          <div className="flex shrink-0 items-center -space-x-3">
            {["neofert-zn-edta-12", "neofert-fe-edta-12"].map((slug) => (
              <div
                key={slug}
                className="relative h-14 w-12 overflow-hidden rounded-xl bg-[#f7faf3] ring-2 ring-[#0d2a1c] transition-transform duration-300 group-hover:-translate-y-1"
              >
                <Image
                  src={`/media/products/catalogue/${slug}.webp`}
                  alt={slug.includes("zn") ? "NEOFERT Zn-EDTA 12%" : "NEOFERT Fe-EDTA 12%"}
                  fill
                  sizes="60px"
                  className="object-contain p-1"
                />
              </div>
            ))}
          </div>
        </a>
      </div>

      <div
        data-reveal-item="true"
        data-delay="160ms"
        className="tech-bridge-actions mt-5 flex flex-wrap items-center gap-3"
      >
        <a
          href="#technology-platforms"
          className="inline-flex items-center gap-2 rounded-full bg-[#c8f169] px-6 py-3 text-xs font-bold tracking-[0.05em] text-[#0d2a1c] uppercase transition-colors hover:bg-[#d8f57f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8f169]"
        >
          Explore platforms <span aria-hidden="true">↓</span>
        </a>
        <Link
          href={DISTRIBUTOR_HREF}
          className="text-xs font-semibold text-white/85 underline decoration-[#b5e05a]/50 underline-offset-4 transition-colors hover:text-white sm:text-sm"
        >
          NEOFERT Distributor
        </Link>
      </div>
    </div>
  );
}

export default function TechnologySequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bottleMoveRef = useRef<HTMLDivElement>(null);
  const bottleTiltRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const curtain1Ref = useRef<HTMLDivElement>(null);
  const curtain2Ref = useRef<HTMLDivElement>(null);
  const word1Ref = useRef<HTMLDivElement>(null);
  const word2Ref = useRef<HTMLDivElement>(null);
  const ring0Ref = useRef<HTMLDivElement>(null);
  const prop0aRef = useRef<HTMLDivElement>(null);
  const prop0bRef = useRef<HTMLDivElement>(null);
  const prop1aRef = useRef<HTMLDivElement>(null);
  const panel0Ref = useRef<HTMLDivElement>(null);
  const panel1Ref = useRef<HTMLDivElement>(null);
  const panel2Ref = useRef<HTMLDivElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);

  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let flowRaf = 0;
    let resizeRaf = 0;
    let currentP = 0;
    let lastTime = performance.now();
    const lastVis = ["", "", ""];
    const lastInert = [false, false, false];
    let lastChapter = 0;

    const setPanel = (
      idx: number,
      el: HTMLDivElement | null,
      opacity: number,
      ty: number,
    ) => {
      if (!el) return;
      const roundedOp = Math.round(opacity * 1000) / 1000;
      const key = `${roundedOp}:${Math.round(ty)}`;
      if (lastVis[idx] !== key) {
        el.style.opacity = String(roundedOp);
        el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        el.style.visibility = roundedOp < 0.01 ? "hidden" : "visible";
        el.style.pointerEvents = roundedOp > 0.6 ? "auto" : "none";
        lastVis[idx] = key;
      }
      const shouldInert = roundedOp < 0.2;
      if (lastInert[idx] !== shouldInert) {
        el.inert = shouldInert;
        el.setAttribute("aria-hidden", shouldInert ? "true" : "false");
        lastInert[idx] = shouldInert;
      }
    };

    const computeTarget = () => {
      const scrollable = section.offsetHeight - stage.offsetHeight;
      if (scrollable <= 0) return 0;
      const top = section.getBoundingClientRect().top;
      return clamp01((HEADER_OFFSET - top) / scrollable);
    };

    const renderPinned = (p: number) => {
      const sw = stage.clientWidth;
      const sh = stage.clientHeight;
      const [xf, yf, scale, rz, ry] = hermiteSpline(BOTTLE_KNOTS, p);

      if (bottleMoveRef.current) {
        const bw = bottleMoveRef.current.offsetWidth;
        const bh = bottleMoveRef.current.offsetHeight;
        const x = xf * sw - bw / 2;
        const y = yf * sh - bh / 2;
        bottleMoveRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }
      if (bottleTiltRef.current) {
        bottleTiltRef.current.style.transform = `perspective(1100px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      }
      if (shadowRef.current && bottleMoveRef.current) {
        const bh = bottleMoveRef.current.offsetHeight;
        const sx = xf * sw;
        const sy = yf * sh + bh * scale * 0.485;
        shadowRef.current.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        const opacity =
          0.18 +
          0.1 * smooth(range(p, 0.22, 0.34)) -
          0.16 * smooth(range(p, 0.62, 0.74));
        shadowRef.current.style.opacity = opacity.toFixed(3);
        shadowRef.current.style.backgroundColor =
          p > 0.28 && p < 0.65 ? "#14532d" : "#050f09";
      }

      const c1 = easeInOutCubic(range(p, 0.22, 0.32));
      const c2 = easeInOutCubic(range(p, 0.62, 0.72));
      if (curtain1Ref.current) {
        curtain1Ref.current.style.clipPath = `inset(${((1 - c1) * 100).toFixed(3)}% 0% 0% 0%)`;
      }
      if (curtain2Ref.current) {
        curtain2Ref.current.style.clipPath = `inset(${((1 - c2) * 100).toFixed(3)}% 0% 0% 0%)`;
      }

      if (word1Ref.current) {
        word1Ref.current.style.transform = `translate3d(${((0.55 - p) * sw * 0.55).toFixed(1)}px, 0, 0)`;
      }
      if (word2Ref.current) {
        word2Ref.current.style.transform = `translate3d(${((0.75 - p) * sw * 0.65).toFixed(1)}px, 0, 0)`;
      }
      if (ring0Ref.current) {
        ring0Ref.current.style.transform = `translate3d(${(-p * 90).toFixed(1)}px, ${(-p * 40).toFixed(1)}px, 0) rotate(${(p * 140).toFixed(2)}deg) scale(${(1 + p * 0.25).toFixed(3)})`;
      }
      if (prop0aRef.current) {
        prop0aRef.current.style.transform = `translate3d(${(-p * 160).toFixed(1)}px, ${(p * 130).toFixed(1)}px, 0) rotate(${(-p * 120).toFixed(1)}deg)`;
      }
      if (prop0bRef.current) {
        prop0bRef.current.style.transform = `translate3d(${(-p * 120).toFixed(1)}px, ${(-p * 110).toFixed(1)}px, 0) rotate(${(p * 95).toFixed(1)}deg)`;
      }
      if (prop1aRef.current) {
        prop1aRef.current.style.transform = `translate3d(${(-p * 90).toFixed(1)}px, ${(p * 70).toFixed(1)}px, 0) rotate(${(-12 - p * 60).toFixed(1)}deg)`;
      }

      const out0 = smooth(range(p, 0.16, 0.235));
      const in1 = smooth(range(p, 0.33, 0.39));
      const out1 = smooth(range(p, 0.56, 0.625));
      const in2 = smooth(range(p, 0.73, 0.79));

      setPanel(0, panel0Ref.current, 1 - out0, -64 * out0);
      setPanel(1, panel1Ref.current, in1 * (1 - out1), 44 * (1 - in1) - 40 * out1);
      setPanel(2, panel2Ref.current, in2, 48 * (1 - in2));

      if (meterRef.current) {
        meterRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      const ch = p < 0.31 ? 0 : p < 0.69 ? 1 : 2;
      if (ch !== lastChapter) {
        lastChapter = ch;
        setChapter(ch);
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (section.dataset.mode !== "pinned") return;
      const target = computeTarget();
      const dt = Math.min(0.06, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const alpha = 1 - Math.exp(-dt * 12);
      currentP += (target - currentP) * alpha;
      if (Math.abs(target - currentP) < 0.00008) currentP = target;
      renderPinned(currentP);
      if (currentP !== target) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const kick = () => {
      if (!rafId && section.dataset.mode === "pinned") {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const flowCur = new Map<HTMLElement, number>();
    let revealIO: IntersectionObserver | null = null;
    let lastFlowTime = performance.now();

    const applyFlowTransform = (el: HTMLElement, v: number) => {
      const kind = el.dataset.flowKind || "prop";
      const speed = parseFloat(el.dataset.speed || "1") || 1;
      if (kind === "bottle") {
        el.style.transform = `translate3d(${(v * 22).toFixed(1)}px, ${(v * -54).toFixed(1)}px, 0) rotate(${(v * 18).toFixed(2)}deg) scale(${(1 - Math.abs(v) * 0.05).toFixed(3)})`;
      } else if (kind === "word") {
        el.style.transform = `translate3d(${(v * -110).toFixed(1)}px, 0, 0)`;
      } else if (kind === "ring") {
        el.style.transform = `rotate(${(v * 110 * speed).toFixed(2)}deg)`;
      } else {
        el.style.transform = `translate3d(${(v * 12 * speed).toFixed(1)}px, ${(v * -38 * speed).toFixed(1)}px, 0) rotate(${(v * 28 * speed).toFixed(1)}deg)`;
      }
    };

    const tickFlow = (now: number) => {
      flowRaf = 0;
      if (section.dataset.mode !== "flow" || mqReduce.matches) return;
      const dt = Math.min(0.06, Math.max(0.001, (now - lastFlowTime) / 1000));
      lastFlowTime = now;
      const alpha = 1 - Math.exp(-dt * 11);
      const vh = window.innerHeight || 1;
      let moving = false;
      const updates: Array<[HTMLElement, number]> = [];

      section.querySelectorAll<HTMLElement>("[data-flow-track]").forEach((el) => {
        const host = el.parentElement || el;
        if (host.getClientRects().length === 0) return;
        const r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const target = Math.max(
          -1,
          Math.min(1, (vh * 0.5 - (r.top + r.height * 0.5)) / (vh * 0.75)),
        );
        const prev = flowCur.get(el) ?? target;
        const next = prev + (target - prev) * alpha;
        const settled = Math.abs(target - next) <= 0.0015;
        const val = settled ? target : next;
        if (!settled) moving = true;
        updates.push([el, val]);
      });

      updates.forEach(([el, val]) => {
        flowCur.set(el, val);
        applyFlowTransform(el, val);
      });

      if (moving) flowRaf = requestAnimationFrame(tickFlow);
    };

    const kickFlow = () => {
      if (!flowRaf && section.dataset.mode === "flow" && !mqReduce.matches) {
        lastFlowTime = performance.now();
        flowRaf = requestAnimationFrame(tickFlow);
      }
    };

    const clearFlowTransforms = () => {
      section.querySelectorAll<HTMLElement>("[data-flow-track]").forEach((el) => {
        el.style.transform = "";
      });
      flowCur.clear();
    };

    const disarmFlowReveals = () => {
      if (revealIO) {
        revealIO.disconnect();
        revealIO = null;
      }
      section.querySelectorAll<HTMLElement>("[data-reveal-state]").forEach((el) => {
        el.removeAttribute("data-reveal-state");
        el.style.transitionDelay = "";
      });
    };

    const armFlowReveals = () => {
      disarmFlowReveals();
      if (mqReduce.matches) return;
      const vh = window.innerHeight || 1;
      const items = Array.from(
        section.querySelectorAll<HTMLElement>("[data-reveal-item]"),
      );
      revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.setAttribute("data-reveal-state", "shown");
              revealIO?.unobserve(el);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
      );
      items.forEach((el) => {
        const delay = el.dataset.delay || "0ms";
        el.style.transitionDelay = delay;
        const top = el.getBoundingClientRect().top;
        el.setAttribute(
          "data-reveal-state",
          top > vh * 0.82 ? "hidden" : "shown",
        );
        revealIO?.observe(el);
      });
    };

    const syncMode = () => {
      const canPin =
        window.innerWidth >= 1024 &&
        window.innerHeight >= 620 &&
        !mqReduce.matches;
      const nextMode = canPin ? "pinned" : "flow";
      section.dataset.mode = nextMode;

      if (canPin) {
        lastVis[0] = lastVis[1] = lastVis[2] = "";
        lastInert[0] = lastInert[1] = lastInert[2] = true;
        if (flowRaf) cancelAnimationFrame(flowRaf);
        flowRaf = 0;
        disarmFlowReveals();
        clearFlowTransforms();
        currentP = computeTarget();
        renderPinned(currentP);
        kick();
      } else {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        [panel0Ref.current, panel1Ref.current, panel2Ref.current].forEach((el) => {
          if (!el) return;
          el.style.opacity = "";
          el.style.transform = "";
          el.style.visibility = "";
          el.style.pointerEvents = "";
          el.inert = false;
          el.removeAttribute("aria-hidden");
        });
        if (lastChapter !== 0) {
          lastChapter = 0;
          setChapter(0);
        }
        clearFlowTransforms();
        armFlowReveals();
        kickFlow();
      }
    };

    const onResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        syncMode();
        kick();
        kickFlow();
      });
    };

    const initRaf = requestAnimationFrame(() => {
      syncMode();
    });

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("scroll", kickFlow, { passive: true });
    window.addEventListener("resize", onResize);
    mqReduce.addEventListener("change", syncMode);

    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("scroll", kickFlow);
      window.removeEventListener("resize", onResize);
      mqReduce.removeEventListener("change", syncMode);
      cancelAnimationFrame(initRaf);
      if (rafId) cancelAnimationFrame(rafId);
      if (flowRaf) cancelAnimationFrame(flowRaf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (revealIO) revealIO.disconnect();
    };
  }, []);

  const goToChapter = (targetP: number) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (section.dataset.mode !== "pinned") {
      document.getElementById("technology-platforms")?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
      });
      return;
    }
    const sectionTopDoc = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = section.offsetHeight - stage.offsetHeight;
    window.scrollTo({
      top: sectionTopDoc - HEADER_OFFSET + targetP * scrollable,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      data-mode="flow"
      aria-label="Technology and NEOFERT Distributor showcase"
      className="tech-seq-section"
    >
      <div ref={stageRef} className="tech-seq-stage">
        {/* PINNED LAYER 0: Deep forest hero backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[#0b2a1d] [[data-mode=pinned]_&]:block"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_74%_50%,rgba(142,212,98,0.24),transparent_68%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_55%_at_15%_85%,rgba(30,122,79,0.32),transparent_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,black,transparent)]" />
          <div className="absolute top-[4%] right-[-2%] font-heading text-[clamp(6rem,14vw,14rem)] font-semibold leading-none tracking-[-0.05em] text-white/[0.04]">
            NEOFERT
          </div>
          <div
            ref={ring0Ref}
            className="absolute top-1/2 right-[9%] h-[62vh] max-h-[540px] w-[62vh] max-w-[540px] -translate-y-1/2 rounded-full border border-[#c8f169]/15"
          >
            <div className="tech-orbit-spin absolute inset-0 rounded-full border border-dashed border-[#c8f169]/20">
              <span className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#c8f169]" />
              <span className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-[#8ed462]" />
            </div>
            <div className="absolute inset-[13%] rounded-full border border-white/[0.08]" />
          </div>
          <div
            ref={prop0aRef}
            className="absolute bottom-[12%] right-[3%] w-[clamp(70px,8vw,120px)] opacity-90"
          >
            <div className="relative aspect-[340/380] w-full">
              <Image src="/media/product-hero/blade.webp" alt="" fill sizes="120px" className="object-contain" />
            </div>
          </div>
          <div
            ref={prop0bRef}
            className="absolute top-[19%] left-[53%] w-[clamp(56px,6vw,92px)] opacity-85"
          >
            <div className="relative aspect-[360/348] w-full">
              <Image src="/media/product-hero/sprig.webp" alt="" fill sizes="100px" className="object-contain" />
            </div>
          </div>
        </div>

        {/* CURTAIN 1: Lime Distributor close-up */}
        <div ref={curtain1Ref} className="tech-curtain tech-curtain-lime" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_26%_52%,rgba(255,255,255,0.55),transparent_70%)]" />
          <div
            ref={word1Ref}
            className="absolute top-[8%] left-[4%] font-heading text-[clamp(6rem,20vw,20rem)] font-semibold leading-none tracking-[-0.05em] whitespace-nowrap text-[#0d2a1c]/[0.065]"
          >
            DISTRIBUTOR
          </div>
          <div
            ref={prop1aRef}
            className="absolute right-[4%] bottom-[11%] w-[clamp(60px,7vw,108px)] opacity-85"
          >
            <Image src="/media/product-hero/dew.webp" alt="" width={303} height={286} className="h-auto w-full" />
          </div>
        </div>

        {/* CURTAIN 2: Deep emerald platforms bridge */}
        <div ref={curtain2Ref} className="tech-curtain tech-curtain-deep" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_68%_at_19%_50%,rgba(142,212,98,0.24),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_82%_30%,rgba(30,122,79,0.32),transparent_70%)]" />
          <div
            ref={word2Ref}
            className="absolute bottom-[6%] left-[-4%] font-heading text-[clamp(5rem,16vw,16rem)] font-semibold leading-none tracking-[-0.05em] whitespace-nowrap text-white/[0.04]"
          >
            PLATFORMS
          </div>
          <div className="tech-orbit-spin absolute top-1/2 left-[19%] h-[50vh] w-[50vh] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#c8f169]/20" />
        </div>

        {/* PANEL 1: Hero */}
        <div
          ref={panel0Ref}
          className="tech-panel tech-panel-0 bg-[#0b2a1d] px-6 py-16 text-white sm:px-10 md:py-20"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_75%_45%,rgba(142,212,98,0.22),transparent_68%)]" />
          <div aria-hidden="true" className="tech-flow-visual pointer-events-none absolute inset-0 overflow-hidden">
            <div
              data-flow-track="true"
              data-flow-kind="word"
              className="absolute top-8 left-[-6%] font-heading text-[22vw] font-semibold leading-none tracking-[-0.05em] whitespace-nowrap text-white/[0.05] will-change-transform sm:top-4 sm:text-[17vw]"
            >
              NEOFERT
            </div>
            <div
              data-flow-track="true"
              data-flow-kind="prop"
              data-speed="1.35"
              className="absolute bottom-[4%] left-[-4%] w-24 opacity-80 sm:w-28"
            >
              <Image src="/media/product-hero/blade.webp" alt="" width={340} height={380} className="h-auto w-full" />
            </div>
          </div>
          <div className="tech-panel-grid relative w-full items-center gap-10 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:px-6">
            <div className="tech-panel-inner mx-auto max-w-[620px] lg:mx-0">
              <HeroCopy />
            </div>
            <div className="tech-flow-visual relative mx-auto mt-10 h-[360px] w-full max-w-[420px] sm:h-[440px]">
              <div
                data-flow-track="true"
                data-flow-kind="ring"
                className="absolute inset-0 will-change-transform"
              >
                <div className="tech-orbit-spin absolute inset-[8%] rounded-full border border-dashed border-[#c8f169]/25">
                  <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#c8f169]" />
                  <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#8ed462]" />
                </div>
              </div>
              <div
                data-flow-track="true"
                data-flow-kind="bottle"
                className="absolute inset-0 flex items-center justify-center will-change-transform"
              >
                <div className="tech-float relative h-full w-[210px] sm:w-[250px]">
                  <Image
                    src={BOTTLE_SRC}
                    alt="NEOFERT Distributor product packaging"
                    fill
                    priority
                    sizes="(max-width: 1024px) 70vw, 320px"
                    className="object-contain drop-shadow-[0_30px_45px_rgba(0,0,0,0.38)]"
                  />
                </div>
              </div>
              <div
                data-flow-track="true"
                data-flow-kind="prop"
                data-speed="1.2"
                className="absolute right-[6%] bottom-[8%] w-16 opacity-90 will-change-transform"
              >
                <Image src="/media/product-hero/sprig.webp" alt="" width={360} height={348} className="h-auto w-full" />
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 2: Explore Distributor */}
        <div
          ref={panel1Ref}
          className="tech-panel tech-panel-1 bg-[#b5e05a] px-6 py-16 sm:px-10 md:py-20"
        >
          <div className="tech-panel-grid relative mx-auto w-full max-w-[1280px] items-center gap-10 md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:px-4">
            <div className="tech-flow-visual relative mx-auto mt-2 h-[215px] w-full max-w-[280px] sm:h-[245px] md:mt-0 md:h-[280px] md:max-w-[300px]">
              <DistributorEmblem />
            </div>
            <div className="tech-panel-inner mx-auto mt-8 max-w-[640px] md:mt-0">
              <DistributorCopy />
            </div>
          </div>
        </div>

        {/* PANEL 3: Platforms bridge */}
        <div
          ref={panel2Ref}
          className="tech-panel tech-panel-2 bg-[#0d2a1c] px-6 py-16 sm:px-10 md:py-20"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_65%_at_20%_50%,rgba(142,212,98,0.16),transparent_70%)]" />
          <div className="tech-panel-grid relative mx-auto w-full max-w-[1280px] lg:px-4">
            <div className="tech-panel-inner mx-auto max-w-[700px]">
              <PlatformsBridgeCopy />
            </div>
          </div>
        </div>

        {/* Ground shadow (pinned only) */}
        <div ref={shadowRef} className="tech-bottle-shadow" aria-hidden="true" />

        {/* Persistent travelling bottle (pinned only) */}
        <div ref={bottleMoveRef} className="tech-bottle-rig" aria-hidden="true">
          <div ref={bottleTiltRef} className="h-full w-full will-change-transform">
            <div className="tech-float h-full w-full">
              <div className="tech-pack-enter relative h-full w-full">
                <Image
                  src={BOTTLE_SRC}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1440px) 26vw, 380px"
                  className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.3)]"
                />
              </div>
            </div>
          </div>

          {/* Bottle-tracking badges on wide desktops only */}
          <div className="hidden 2xl:block">
            {[
              { top: "18%", text: "Silicon adjuvant" },
              { top: "48%", text: "Sticker · Spreader" },
              { top: "78%", text: "500 ml pack" },
            ].map((b) => (
              <div
                key={b.text}
                className="absolute right-full flex -translate-y-1/2 items-center"
                style={{ top: b.top, marginRight: "-14px" }}
              >
                <span className="whitespace-nowrap rounded-full bg-[#0d2a1c] px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(13,42,28,0.22)]">
                  {b.text}
                </span>
                <span className="h-px w-6 bg-[#0d2a1c]/55" aria-hidden="true" />
                <span className="-ml-2 h-2 w-2 rounded-full bg-[#0d2a1c] ring-2 ring-white/80" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>

        {/* Floating dark-glass chapter HUD */}
        <div className="tech-seq-hud pointer-events-none absolute inset-x-0 bottom-3 z-40 items-center justify-center">
          <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-[#0b2a1d]/88 p-1 text-white shadow-[0_14px_34px_rgba(0,0,0,0.28)] ring-1 ring-white/15 backdrop-blur-md">
            {CHAPTERS.map((c, i) => {
              const active = chapter === i;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => goToChapter(c.p)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#c8f169] ${
                    active
                      ? "bg-[#c8f169] text-[#0d2a1c]"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="tabular-nums">{c.number}</span>
                  <span>{c.label}</span>
                </button>
              );
            })}
            <div className="mx-2 hidden h-1 w-16 overflow-hidden rounded-full bg-white/15 sm:block">
              <div
                ref={meterRef}
                className="h-full w-full origin-left rounded-full bg-[#c8f169]"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <a
              href="#technology-platforms"
              className="hidden rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-white/70 transition-colors hover:text-white lg:inline-flex"
            >
              Skip ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
