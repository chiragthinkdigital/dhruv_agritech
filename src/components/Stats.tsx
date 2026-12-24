"use client";

import { useEffect, useRef } from "react";
import styles from "./Stats.module.css";

type Stat = {
  value: number;
  suffix: string;
  label: string;
  subLabel?: string;
  icon: "bag" | "droplet" | "sprout" | "pin" | "handshake" | "globe";
};

const stats: Stat[] = [
  { value: 10500, suffix: "", label: "Metric tonnes per year", subLabel: "Powder formulations", icon: "bag" },
  { value: 13500, suffix: "", label: "Kilolitres per year", subLabel: "Liquid formulations", icon: "droplet" },
  { value: 55000, suffix: "+", label: "Registered farmers", icon: "sprout" },
  { value: 15, suffix: "+", label: "States covered", icon: "pin" },
  { value: 1500, suffix: "+", label: "Registered partners", icon: "handshake" },
  { value: 12, suffix: "+", label: "Countries covered", icon: "globe" },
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
    <span ref={ref}>
      {formatNumber(value)}
      {suffix}
    </span>
  );
}

function Icon({ name }: { name: Stat["icon"] }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    className: styles.icon,
  };

  switch (name) {
    case "bag":
      return (
        <svg {...common}>
          <path d="M6 8h12l-1 12H7L6 8Z" />
          <path d="M9 8V6a3 3 0 1 1 6 0v2" />
        </svg>
      );
    case "droplet":
      return (
        <svg {...common}>
          <path d="M12 3s-6 6.2-6 10a6 6 0 0 0 12 0c0-3.8-6-10-6-10Z" />
        </svg>
      );
    case "sprout":
      return (
        <svg {...common}>
          <path d="M12 21v-8" />
          <path d="M12 13c-4.5 0-7-2.5-7-7 4.5 0 7 2.5 7 7Z" />
          <path d="M12 15c4.5 0 7-2.5 7-7-4.5 0-7 2.5-7 7Z" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.3" />
        </svg>
      );
    case "handshake":
      return (
        <svg {...common}>
          <path d="m8 12 2 2a1.5 1.5 0 0 0 2 0l1-1a1.5 1.5 0 0 1 2 0l2 2" />
          <path d="m2 12 4-4 3 3 3-3 3 3 4-4 3 3-5 5-2-2-1 1a3 3 0 0 1-4 0l-1-1-2 2-5-5Z" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17" />
          <path d="M12 3.5c2.5 2.5 4 5.2 4 8.5s-1.5 6-4 8.5c-2.5-2.5-4-5.2-4-8.5s1.5-6 4-8.5Z" />
        </svg>
      );
  }
}

export default function Stats() {
  return (
    <section className={styles.stats} aria-label="Key figures">
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((stat, index) => {
            const odd = index % 2 === 0;
            return (
              <article key={stat.label} className={`${styles.panel} ${odd ? styles.panelOdd : styles.panelEven}`}>
                <div className={styles.copy}>
                  <p className={styles.number}>
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className={styles.label}>{stat.label}</p>
                  {stat.subLabel ? <p className={styles.sublabel}>{stat.subLabel}</p> : null}
                </div>
                <div className={styles.iconWrap}>
                  <Icon name={stat.icon} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
