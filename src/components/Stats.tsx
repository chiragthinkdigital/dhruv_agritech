"use client";

import { useEffect, useRef } from "react";

type Stat = {
  value: number;
  suffix: string;
  label: string;
  note?: string;
};

const stats: Stat[] = [
  {
    value: 10500,
    suffix: "",
    label: "Metric Ton per year",
    note: "Powder Formulations",
  },
  {
    value: 13500,
    suffix: "",
    label: "Kilolitre per year",
    note: "Liquid Formulations",
  },
  { value: 55000, suffix: "+", label: "Registered Farmers" },
  { value: 15, suffix: "+", label: "States Covered" },
  { value: 1500, suffix: "+", label: "Registered Partners" },
  { value: 12, suffix: "+", label: "Countries Covered" },
];

function formatNumber(value: number) {
  return value.toLocaleString("en-IN");
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const render = (n: number) => {
      node.textContent = `${formatNumber(n)}${suffix}`;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      render(value);
      return;
    }

    render(0);
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        const duration = 1600;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          render(Math.round(eased * value));
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            render(value);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatNumber(0)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="bg-[var(--cream)] px-6 py-16 md:px-10 md:py-24" aria-label="Key figures">
      <div className="mx-auto max-w-[1600px]">
        <div className="reveal grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={`${stat.value}-${stat.label}`}
              className="rounded-[32px] bg-white px-6 py-8 shadow-[0_20px_50px_rgba(14,59,42,0.08)]"
            >
              <p className="font-heading text-4xl font-medium leading-none tracking-[-0.04em] sm:text-5xl xl:text-[3.5rem]">
                <span className="brand-gradient-text">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
              </p>
              <p className="mt-4 min-h-[2.75rem] text-sm font-medium leading-snug text-[var(--ink)] md:text-base">
                {stat.label}
              </p>
              {stat.note ? (
                <p className="mt-2 text-[11px] font-medium tracking-[0.14em] text-[#355445] uppercase">
                  {stat.note}
                </p>
              ) : (
                <p className="mt-2 text-[11px] tracking-[0.14em] text-transparent uppercase select-none" aria-hidden="true">
                  &nbsp;
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
