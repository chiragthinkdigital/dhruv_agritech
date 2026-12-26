"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/hero1.jpg",
    alt: "Sustainable agriculture and healthy crop growth in the field",
  },
  {
    src: "/images/view-woman-working-agricultural-sector-celebrate-labour-day-women.jpg",
    alt: "Farmer working in the agricultural field",
  },
  {
    src: "/images/organic-farm-harvests-fresh-fruit-vegetables-generated-by-ai.jpg",
    alt: "Fresh organic farm harvest of fruits and vegetables",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    let id: number | undefined;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      id = window.setInterval(() => {
        setActive((i) => (i + 1) % slides.length);
      }, 4500);
    };

    if ((window as Window & { __dhruvPreloaderDone?: boolean }).__dhruvPreloaderDone) {
      start();
    } else {
      window.addEventListener("dhruv:preloader-done", start);
    }

    return () => {
      window.removeEventListener("dhruv:preloader-done", start);
      if (id !== undefined) window.clearInterval(id);
    };
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#132a18]" aria-label="Hero banner">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: index === active ? 1 : 0 }}
          aria-hidden={index !== active}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-[#0f2415]/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f2415]/55 via-transparent to-[#0f2415]/60" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-24 text-center text-white">
        {/* <p className="mb-6 text-[12px] font-semibold tracking-[0.28em] uppercase text-white/80">
          Dhruv AgriTechnologies
        </p> */}
        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Dhruv AgriTechnologies
        </h1>
        <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">
          Smart Nutrition for Stronger Harvest
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-white/70">
        <span className="text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <span className="h-10 w-px bg-white/40" />
      </div>
    </section>
  );
}
