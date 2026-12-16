"use client";

import { useEffect, useRef } from "react";

export default function Cta() {
  const areaRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const area = areaRef.current;
    const button = buttonRef.current;
    if (!area || !button) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !finePointer) return;

    const onMove = (e: MouseEvent) => {
      const r = button.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dist = Math.hypot(dx, dy);
      if (dist < 160) {
        button.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;
      } else {
        button.style.transform = "";
      }
    };

    const onLeave = () => {
      button.style.transform = "";
    };

    area.addEventListener("mousemove", onMove);
    area.addEventListener("mouseleave", onLeave);
    return () => {
      area.removeEventListener("mousemove", onMove);
      area.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section id="contact" className="px-4 pb-4 md:px-[3vw] md:pb-[3vw]">
      <div
        ref={areaRef}
        className="relative overflow-hidden rounded-[40px] px-6 py-20 text-center md:rounded-[56px] md:px-[5vw] md:py-[14vh]"
        style={{
          background:
            "radial-gradient(60% 80% at 20% 0%, #DFFB9C, transparent 70%), radial-gradient(60% 80% at 90% 100%, #9ADBB5, transparent 70%), #EAF8EE",
        }}
      >
        <p className="reveal mb-6 text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">
          Partner With Us
        </p>
        <h2 className="reveal mx-auto max-w-[1100px] font-heading text-[clamp(2.75rem,8vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.035em] text-[var(--ink)]">
          Let’s grow something{" "}
          <span className="brand-gradient-text">remarkable</span>
        </h2>
        <p className="reveal mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-[#355445]">
          From formulation to field, Dhruv AgriTech supports farmers and partners
          with dependable crop nutrition solutions.
        </p>
        <div className="reveal mt-12">
          <a
            ref={buttonRef}
            href="#contact-details"
            className="inline-flex items-center justify-center rounded-full bg-[var(--deep)] px-10 py-5 text-base font-bold text-white transition-[transform,box-shadow,background-color] duration-200 hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)] md:px-12 md:py-[22px] md:text-xl"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
