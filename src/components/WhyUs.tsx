"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const sentence =
  "Agriculture is evolving. We combine science and crop nutrition to help every field *grow better,* season after season.";

type Token = { text: string; key: boolean };

function parseSentence(input: string): Token[] {
  const tokens: Token[] = [];
  let key = false;
  for (const raw of input.split(" ")) {
    let word = raw;
    let starts = false;
    let ends = false;
    if (word.startsWith("*")) {
      starts = true;
      word = word.slice(1);
    }
    if (word.endsWith("*")) {
      ends = true;
      word = word.slice(0, -1);
    }
    if (starts) key = true;
    tokens.push({ text: word, key });
    if (ends) key = false;
  }
  return tokens;
}

const tokens = parseSentence(sentence);

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.color = el.dataset.key === "1" ? "#1E7A4F" : "#0B2A1D";
      });
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      const active = Math.round(progress * 1.15 * tokens.length);
      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        const on = i < active;
        if (on) {
          el.style.color = el.dataset.key === "1" ? "#1E7A4F" : "#0B2A1D";
        } else {
          el.style.color = "#C9D6CC";
        }
      });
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
    <section ref={sectionRef} id="about" className="relative h-[180vh] bg-[var(--cream)] md:h-[260vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-6 pt-16 md:px-[7vw] md:pt-24">
        <Image
          src="/images/hand-painted-watercolor-summer-tropical-pattern2.png"
          alt=""
          fill
          aria-hidden="true"
          className="pointer-events-none object-cover object-center opacity-80"
          sizes="100vw"
        />
        <p className="relative z-10 mb-6 font-bold uppercase text-[var(--mid)]">
          <span className="text-sm tracking-[0.2em]">Why </span>
          <span className="text-xl tracking-[0.12em] md:text-3xl">Dhruv AgriTechnologies</span>
        </p>
        <h2 className="relative z-10 max-w-[1200px] text-[clamp(2rem,4.6vw,4.25rem)] font-medium leading-[1.12] tracking-[-0.02em]">
          {tokens.map((token, i) => (
            <span
              key={`${token.text}-${i}`}
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
              data-key={token.key ? "1" : "0"}
              className="transition-colors duration-200"
              style={{ color: "#aab6ad" }}
            >
              {token.text}{" "}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
