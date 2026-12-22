"use client";

import { useEffect, useRef } from "react";

type Props = {
  value: number;
  suffix?: string;
  className?: string;
};

function formatNumber(value: number) {
  return value.toLocaleString("en-US");
}

export default function ImpactCounter({ value, suffix = "", className }: Props) {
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
    <span ref={ref} className={className}>
      {formatNumber(value)}
      {suffix}
    </span>
  );
}
