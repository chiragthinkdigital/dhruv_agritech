"use client";

import { useEffect, useRef } from "react";

type Stat = {
  value: number;
  suffix: string;
  label: string;
  subLabel?: string;
  iconPath: string;
};

const stats: Stat[] = [
  {
    value: 10500,
    suffix: "",
    label: "Metric tonnes per year",
    subLabel: "Powder formulations",
    iconPath: "M4 20h16M6 20l2-12h8l2 12M9 8V5h6v3",
  },
  {
    value: 13500,
    suffix: "",
    label: "Kilolitres per year",
    subLabel: "Liquid formulations",
    iconPath: "M12 3C9 8 6 11 6 15a6 6 0 0012 0c0-4-3-7-6-12z",
  },
  {
    value: 55000,
    suffix: "+",
    label: "Registered farmers",
    iconPath: "M12 21V11M12 11C7 11 5 8 5 4c5 0 7 3 7 7zM12 14c5 0 7-3 7-7-5 0-7 3-7 7z",
  },
  {
    value: 15,
    suffix: "+",
    label: "States covered",
    iconPath: "M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 8a2 2 0 100 4 2 2 0 000-4z",
  },
  {
    value: 1500,
    suffix: "+",
    label: "Registered partners",
    iconPath: "M3 12l5-5 4 3 4-3 5 5-7 7-3-2-3 2z",
  },
  {
    value: 12,
    suffix: "+",
    label: "Countries covered",
    iconPath: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c-4 4-4 14 0 18M12 3c4 4 4 14 0 18",
  },
];

function formatNumber(value: number) {
  return value.toLocaleString("en-US");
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
    <span ref={ref} className="tabular-nums whitespace-nowrap">
      {formatNumber(value)}
      {suffix}
    </span>
  );
}

function StatIcon({ path, className }: { path: string; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={path} />
    </svg>
  );
}

export default function Stats() {
  return (
    <section className="bg-white" aria-label="Key figures">
      <div className="mx-auto flex min-h-[460px] max-w-[1232px] items-center px-6 py-10" style={{ boxSizing: "border-box" }}>
        <div className="grid w-full grid-cols-2 items-start gap-4 min-[1120px]:grid-cols-[repeat(auto-fit,minmax(165px,1fr))]">
          {stats.map((stat, index) => {
            const dark = index % 2 === 1;
            return (
              <article
                key={`${stat.value}-${stat.label}`}
                className={[
                  "rounded-[80px] px-[10px] pb-12 pt-9 text-center min-[768px]:rounded-[100px]",
                  dark ? "bg-[#0f2a1d] min-[1120px]:mt-8" : "bg-[#e5f0d8]",
                ].join(" ")}
              >
                <div className="flex justify-center">
                  <StatIcon
                    path={stat.iconPath}
                    className={`h-9 w-9 ${dark ? "text-[#8cc63f]" : "text-[#1d7a46]"}`}
                  />
                </div>
                <p
                  className={`mt-6 font-heading text-[clamp(28px,8.5vw,36px)] font-semibold leading-[1.1] min-[768px]:text-[36px] ${dark ? "text-white" : "text-[#0f2a1d]"}`}
                >
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className={`mt-[6px] text-[16px] leading-[1.35] ${dark ? "text-[#e3efe7]" : "text-[#33503f]"}`}>
                  {stat.label}
                </p>
                {stat.subLabel ? (
                  <p className={`mt-[2px] text-[15px] leading-[1.35] ${dark ? "text-[#a9c9b8]" : "text-[#4b6355]"}`}>
                    {stat.subLabel}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

