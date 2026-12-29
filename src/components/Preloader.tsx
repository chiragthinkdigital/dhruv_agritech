"use client";

import { useEffect, useState } from "react";

type Phase = "welcome" | "to" | "brand" | "exit";

const welcomes = ["नमस्कार", "स्वागत", "Welcome"];

const PRELOADER_KEY = "dhruv-preloader-seen";

export default function Preloader() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem(PRELOADER_KEY) !== "1";
  });
  const [phase, setPhase] = useState<Phase>("welcome");
  const [welcomeIndex, setWelcomeIndex] = useState(0);

  useEffect(() => {
    if (!show) {
      (window as Window & { __dhruvPreloaderDone?: boolean }).__dhruvPreloaderDone = true;
      window.dispatchEvent(new Event("dhruv:preloader-done"));
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = root.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevScrollRestoration = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    root.classList.add("preloader-lock");
    body.classList.add("preloader-lock");

    const blockScroll = (event: Event) => event.preventDefault();
    const blockScrollKeys = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("keydown", blockScrollKeys);

    const timers: number[] = [];
    let finished = false;

    const schedule = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const unlock = () => {
      root.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      root.classList.remove("preloader-lock");
      body.classList.remove("preloader-lock");
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", blockScrollKeys);
      window.history.scrollRestoration = prevScrollRestoration;
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach((t) => window.clearTimeout(t));
      unlock();
      window.sessionStorage.setItem(PRELOADER_KEY, "1");
      (window as Window & { __dhruvPreloaderDone?: boolean }).__dhruvPreloaderDone = true;
      window.dispatchEvent(new Event("dhruv:preloader-done"));
      setShow(false);
    };

    if (reduce) {
      schedule(() => setWelcomeIndex(2), 0);
      schedule(() => setPhase("to"), 300);
      schedule(() => setPhase("brand"), 600);
      schedule(() => setPhase("exit"), 1400);
      schedule(finish, 2000);
    } else {
      // Cycle welcomes: Namaskar -> Swagat -> Welcome
      schedule(() => setWelcomeIndex(1), 1500);
      schedule(() => setWelcomeIndex(2), 3000);
      // then "to"
      schedule(() => setPhase("to"), 4500);
      // then brand name
      schedule(() => setPhase("brand"), 5400);
      // hold, then exit
      schedule(() => setPhase("exit"), 7800);
      schedule(finish, 9000);
    }

    // safety: never trap the user
    timers.push(window.setTimeout(finish, 10500));

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      unlock();
    };
  }, [show]);

  if (!show) return null;

  const showTo = phase === "to" || phase === "brand" || phase === "exit";
  const showBrand = phase === "brand" || phase === "exit";
  const isExiting = phase === "exit";

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-[#0b2a1d] transition-opacity duration-[1100ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isExiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden={isExiting}
      aria-label="Loading"
      role="status"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_45%,rgba(120,184,42,0.12),transparent_70%)]" />
      <div
        className={`relative flex flex-col items-center px-6 text-center transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExiting ? "-translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="min-h-[3.5rem] sm:min-h-[4.5rem] md:min-h-[5.5rem] flex items-end justify-center">
          <p
            key={welcomeIndex}
            className="preloader-word font-heading text-4xl font-medium tracking-tight text-[#f7faf1] sm:text-5xl md:text-6xl"
          >
            {welcomes[welcomeIndex]}
          </p>
        </div>

        <div
          className={`mt-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mt-5 ${
            showTo ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          }`}
        >
          <span className="font-sans text-sm font-medium uppercase tracking-[0.45em] text-[#c8f169]/80 sm:text-base">
            to
          </span>
        </div>

        <div
          className={`mt-5 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mt-7 ${
            showBrand
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-5 scale-[0.98] opacity-0"
          }`}
        >
          <h1 className="font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-[#f7faf1] sm:text-5xl md:text-6xl lg:text-7xl">
            Dhruv{" "}
            <span className="brand-gradient-text">Agritechnologies</span>
          </h1>
        </div>

        <div className="mt-10 h-px w-20 overflow-hidden bg-[#f7faf1]/10 sm:mt-12">
          <span className="preloader-line block h-full w-full origin-left bg-[#c8f169]/70" />
        </div>
      </div>
    </div>
  );
}
