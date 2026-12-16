"use client";

import { useEffect, useRef } from "react";

export default function ExpandingPanel() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      card.style.width = "100%";
      card.style.height = "100%";
      card.style.borderRadius = "0px";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      const mobile = window.innerWidth < 768;
      const startW = mobile ? 88 : 56;
      const startH = mobile ? 64 : 60;
      const startR = mobile ? 32 : 48;
      card.style.width = `${startW + (100 - startW) * p}vw`;
      card.style.height = `${startH + (100 - startH) * p}vh`;
      card.style.borderRadius = `${startR * (1 - p)}px`;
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
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[180vh] bg-[var(--cream)] md:h-[260vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div
          ref={cardRef}
          className="relative grid place-items-center overflow-hidden shadow-[0_40px_100px_rgba(30,122,79,0.3)]"
          style={{
            width: "56vw",
            height: "60vh",
            borderRadius: "48px",
            background:
              "linear-gradient(135deg, #0E3B2A 0%, #1E7A4F 55%, #8FD16A 120%)",
          }}
        >
          <svg
            viewBox="0 0 800 500"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            stroke="#C8F169"
            strokeWidth="1.5"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full opacity-50"
          >
            <path d="M-20 100C150 40 300 180 450 110S700 60 820 120" />
            <path d="M-20 160C150 100 300 240 450 170S700 120 820 180" />
            <path d="M-20 220C150 160 300 300 450 230S700 180 820 240" />
            <path d="M-20 280C150 220 300 360 450 290S700 240 820 300" />
            <path d="M-20 340C150 280 300 420 450 350S700 300 820 360" />
            <path d="M-20 400C150 340 300 480 450 410S700 360 820 420" />
          </svg>
          <h2 className="relative max-w-[1100px] px-6 text-center font-heading text-[clamp(2.125rem,6vw,6rem)] font-medium leading-none tracking-[-0.03em] text-white">
            From soil to <span className="text-[var(--lime)]">harvest</span>, in
            every field.
          </h2>
        </div>
      </div>
    </section>
  );
}
