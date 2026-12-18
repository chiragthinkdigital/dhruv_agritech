"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import styles from "./ProductHero.module.css";

type Slide = {
  word: string;
  wordEm: number;
  name: string;
  copy: string;
  pack: string;
  primary: string;
  secondary: string;
  ink: string;
  productId: string | null;
  props: string[];
};

type TransitionState = {
  from: number;
  to: number;
  direction: number;
  manual: boolean;
};

type CSSVars = CSSProperties & Record<`--${string}`, string>;

const slides: Slide[] = [
  {
    word: "PROTINATE",
    wordEm: 5.17,
    name: "NEOFERT Protinate",
    copy: "Amino Acid Chelated Mix Micronutrient Fertilizer",
    pack: "protinate",
    primary: "#087A45",
    secondary: "#075B35",
    ink: "#FFFFFF",
    productId: "/media/products/neofert-protinate-new.webp",
    props: ["blade", "sprig", "tomato", "pepper", "citrus", "citrus", "blade"],
  },
  {
    word: "ZINC",
    wordEm: 2.15,
    name: "NEOFERT Zn",
    copy: "Protinate Chelated Zinc 12%",
    pack: "zinc",
    primary: "#C5A66B",
    secondary: "#E5D1A5",
    ink: "#34260F",
    productId: null,
    props: ["citrus", "mineral", "sprig", "blade", "mineral", "blade", "citrus"],
  },
  {
    word: "DISTRIBUTOR",
    wordEm: 6.174,
    name: "NEOFERT Distributor",
    copy: "Suitable for All Crops",
    pack: "distributor",
    primary: "#8BBE55",
    secondary: "#5D923A",
    ink: "#162819",
    productId: "/media/products/distributor.webp",
    props: ["blade", "dew", "sprig", "citrus", "dew", "citrus", "blade"],
  },
  {
    word: "MYCOGOLD",
    wordEm: 5.345,
    name: "MYCOGOLD",
    copy: "Biotech Research Product",
    pack: "mycogold",
    primary: "#C46A43",
    secondary: "#E4AA64",
    ink: "#27190F",
    productId: "/media/products/mycogold.webp",
    props: ["sprig", "soil", "seedling", "citrus", "soil", "blade", "citrus"],
  },
];

const autoplayDelay = 5000;
const manualDelay = 6000;
const transitionDuration = 970;

const timingIn = [
  0, 0.031, 0.134, 0.206, 0.278, 0.34, 0.412, 0.485, 0.546, 0.583, 0.62,
  0.69, 0.79, 0.85, 0.93, 1,
];
const timingOut = [
  0, 0.006, 0.012, 0.023, 0.047, 0.07, 0.105, 0.158, 0.246, 0.55, 0.825,
  0.9, 0.94, 0.956, 0.975, 1,
];

const propPositions = [
  [26.4, 18.9, 9, -25],
  [66.7, 25, 10, 27],
  [20.5, 52.2, 10.4, -18],
  [86.5, 50.6, 9.4, 22],
  [66.7, 65.6, 9.7, -12],
  [0, 65.6, 17.7, 38],
  [96, 8, 13.9, -45],
];

const layerWeights: Record<string, number> = {
  word: 0.4,
  shadow: 0.3,
  pack: 0.15,
  prop: 0.55,
  near: 0.75,
};

const imageSizes: Record<string, { width: number; height: number }> = {
  protinate: { width: 805, height: 1230 },
  zinc: { width: 879, height: 1350 },
  distributor: { width: 693, height: 1278 },
  mycogold: { width: 544, height: 751 },
  blade: { width: 340, height: 380 },
  sprig: { width: 360, height: 348 },
  tomato: { width: 351, height: 376 },
  pepper: { width: 317, height: 378 },
  citrus: { width: 334, height: 360 },
  mineral: { width: 373, height: 269 },
  dew: { width: 303, height: 286 },
  soil: { width: 380, height: 362 },
  seedling: { width: 293, height: 380 },
};

function asset(name: string) {
  return `/media/product-hero/${name}.webp`;
}

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function easedTransition(progress: number) {
  const value = Math.min(1, Math.max(0, progress));
  let segment = 1;
  while (segment < timingIn.length - 1 && value > timingIn[segment]) segment += 1;
  const local = Math.max(
    0,
    Math.min(
      1,
      (value - timingIn[segment - 1]) /
        (timingIn[segment] - timingIn[segment - 1]),
    ),
  );
  return (
    timingOut[segment - 1] +
    (timingOut[segment] - timingOut[segment - 1]) *
      local *
      local *
      (3 - 2 * local)
  );
}

function decodeImages(images: HTMLImageElement[]) {
  if (!images.length) return Promise.resolve();
  return new Promise<void>((resolve) => {
    let finished = false;
    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      resolve();
    }, 12000);
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve();
    };
    Promise.all(
      images.map((image) => image.decode().catch(() => undefined)),
    ).then(finish, finish);
  });
}

function ArrowDown() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="14" y="4" width="4" height="16" rx="1" />
      <rect x="6" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export default function ProductHero() {
  const rootRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<{ id: number; x: number; y: number } | null>(null);
  const transitionLock = useRef(false);
  const nextAtRef = useRef(0);
  const pendingIdRef = useRef(0);
  const shouldPauseRef = useRef(false);
  const [current, setCurrent] = useState(0);
  const [transition, setTransition] = useState<TransitionState | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(true);
  const [pageHidden, setPageHidden] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [opening, setOpening] = useState(true);
  const [tabMetrics, setTabMetrics] = useState({ left: 0, width: 0 });

  const activeIndex = transition?.to ?? current;
  const activeSlide = slides[activeIndex];
  const shouldPause =
    userPaused || reducedMotion || !visible || pageHidden || frozen;

  useEffect(() => {
    shouldPauseRef.current = shouldPause;
    if (shouldPause) nextAtRef.current = 0;
  }, [shouldPause]);

  const goTo = useCallback(
    (target: number, direction?: number, manual = true) => {
      const count = slides.length;
      const next = ((target % count) + count) % count;
      if (transitionLock.current || next === current) return;
      const dir = direction ?? (next > current ? 1 : -1);
      nextAtRef.current = performance.now() + (manual ? manualDelay : autoplayDelay);
      if (reducedMotion) {
        setCurrent(next);
        return;
      }
      const root = rootRef.current;
      const toScene = root?.querySelector(
        `[data-slide="${next}"]`,
      ) as HTMLElement | null;
      transitionLock.current = true;
      const pendingId = ++pendingIdRef.current;
      const start = () => {
        if (pendingId !== pendingIdRef.current) return;
        if (
          !manual &&
          (document.hidden || shouldPauseRef.current)
        ) {
          transitionLock.current = false;
          nextAtRef.current = performance.now() + autoplayDelay;
          return;
        }
        nextAtRef.current =
          performance.now() + (manual ? manualDelay : autoplayDelay);
        setOpening(false);
        setTransition({ from: current, to: next, direction: dir, manual });
      };
      const fail = () => {
        if (pendingId !== pendingIdRef.current) return;
        transitionLock.current = false;
        nextAtRef.current = performance.now() + autoplayDelay;
      };
      if (!toScene) {
        fail();
        return;
      }
      void decodeImages(Array.from(toScene.querySelectorAll("img"))).then(start, fail);
    },
    [current, reducedMotion],
  );

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01 },
    );
    if (rootRef.current) observer.observe(rootRef.current);

    const syncVisibility = () => setPageHidden(document.hidden);
    const onFreeze = () => setFrozen(true);
    const onResume = () => {
      setFrozen(false);
      setPageHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", syncVisibility);
    document.addEventListener("freeze", onFreeze);
    document.addEventListener("resume", onResume);

    const openingTimer = setTimeout(() => setOpening(false), 900);

    return () => {
      motionQuery.removeEventListener("change", syncMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      document.removeEventListener("freeze", onFreeze);
      document.removeEventListener("resume", onResume);
      clearTimeout(openingTimer);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const tabs = tabsRef.current;
    if (!root || !tabs) return;
    let alive = true;

    const update = () => {
      if (!alive) return;
      const header = document.querySelector("header");
      if (header) root.style.setProperty("--header-space", `${header.offsetHeight}px`);
      const tab = tabs.children[activeIndex] as HTMLElement | undefined;
      if (tab) setTabMetrics({ left: tab.offsetLeft, width: tab.offsetWidth });
    };

    update();
    void document.fonts?.ready.then(update).catch(() => undefined);
    const observer = new ResizeObserver(update);
    observer.observe(root);
    observer.observe(tabs);
    const header = document.querySelector("header");
    if (header) observer.observe(header);

    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [activeIndex]);

  useEffect(() => {
    if (!transition) return;
    const root = rootRef.current;
    if (!root) {
      transitionLock.current = false;
      setTransition(null);
      return;
    }

    const fromScene = root.querySelector(
      `[data-slide="${transition.from}"]`,
    ) as HTMLElement | null;
    const toScene = root.querySelector(
      `[data-slide="${transition.to}"]`,
    ) as HTMLElement | null;
    if (!fromScene || !toScene) {
      transitionLock.current = false;
      setTransition(null);
      return;
    }

    const fromLayers = Array.from(
      fromScene.querySelectorAll<HTMLElement>("[data-layer]"),
    );
    const toLayers = Array.from(
      toScene.querySelectorAll<HTMLElement>("[data-layer]"),
    );
    let cancelled = false;
    let raf = 0;

    const reset = () => {
      fromScene.style.clipPath = "";
      fromScene.style.zIndex = "";
      toScene.style.zIndex = "";
      [...fromLayers, ...toLayers].forEach((layer) => {
        layer.style.transform = "";
      });
    };

    const finish = () => {
      if (cancelled) return;
      reset();
      setCurrent(transition.to);
      setTransition(null);
      transitionLock.current = false;
    };

    const step = (progress: number) => {
      const eased = easedTransition(progress);
      const width = root.clientWidth;
      const fade = (1 - Math.max(0, (progress - 0.48) / 0.52)) ** 2;
      fromScene.style.clipPath =
        transition.direction === 1
          ? `inset(0 ${100 * eased}% 0 0)`
          : `inset(0 0 0 ${100 * eased}%)`;
      fromLayers.forEach((layer) => {
        layer.style.transform = `translate3d(${-transition.direction * eased * 0.14 * width}px, 0, 0)`;
      });
      toLayers.forEach((layer) => {
        const weight = layerWeights[layer.dataset.layer ?? ""] ?? 0.4;
        layer.style.transform = `translate3d(${transition.direction * fade * weight * width}px, 0, 0)`;
      });
    };

    fromScene.style.zIndex = "2";
    toScene.style.zIndex = "1";
    step(0);
    const started = performance.now();
    const animate = (now: number) => {
      if (cancelled) return;
      const progress = Math.min(1, (now - started) / transitionDuration);
      step(progress);
      if (progress < 1) raf = requestAnimationFrame(animate);
      else finish();
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      reset();
      transitionLock.current = false;
    };
  }, [transition, reducedMotion]);

  useEffect(() => {
    if (shouldPause || transition) return;
    const wait = nextAtRef.current
      ? Math.max(0, nextAtRef.current - performance.now())
      : autoplayDelay;
    const timer = setTimeout(() => goTo(current + 1, 1, false), wait);
    return () => clearTimeout(timer);
  }, [current, goTo, shouldPause, transition]);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      !["ArrowRight", "ArrowLeft"].includes(event.key)
    ) {
      return;
    }
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    goTo(current + direction, direction);
    if (tabsRef.current?.contains(event.target as Node)) {
      const target = (current + direction + slides.length) % slides.length;
      (tabsRef.current.children[target] as HTMLButtonElement | undefined)?.focus();
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (
      !event.isPrimary ||
      event.button !== 0 ||
      target.closest("button, a")
    ) {
      return;
    }
    pointerRef.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const deltaX = event.clientX - pointer.x;
    const deltaY = event.clientY - pointer.y;
    pointerRef.current = null;
    if (Math.abs(deltaX) >= 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      const direction = deltaX < 0 ? 1 : -1;
      goTo(current + direction, direction);
    }
  };

  const rootStyle: CSSVars = {
    "--ink": activeSlide.ink,
    "--surface": activeSlide.primary,
    "--header-space": "96px",
    "--tab-left": `${tabMetrics.left}px`,
    "--tab-width": `${tabMetrics.width}px`,
  };

  return (
    <section
      ref={rootRef}
      className={styles.dcp}
      dir="ltr"
      aria-labelledby="product-range-heading"
      aria-roledescription="carousel"
      tabIndex={0}
      data-current={activeIndex}
      data-transition={transition ? String(transition.direction) : "idle"}
      data-opening={opening ? "true" : "false"}
      data-animate={visible && !shouldPause ? "true" : "false"}
      style={rootStyle}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        pointerRef.current = null;
      }}
    >
      <h1 className="sr-only" dir="auto" id="product-range-heading">
        Crop Nutrition &amp; Protection Solutions
      </h1>

      {slides.map((slide, slideIndex) => {
        const sceneVisible =
          slideIndex === current || slideIndex === transition?.to;
        const sceneStyle: CSSVars = {
          "--primary": slide.primary,
          "--secondary": slide.secondary,
          "--word-fit": `${95 / slide.wordEm}vw`,
          "--word-fit-mobile": `${92 / slide.wordEm}vw`,
        };
        return (
          <div
            key={slide.word}
            className={styles["dcp-scene"]}
            data-slide={slideIndex}
            hidden={!sceneVisible}
            aria-hidden="true"
            style={sceneStyle}
          >
            <div
              data-layer="word"
              className={`${styles["dcp-layer"]} ${styles["dcp-word"]}`}
            >
              <span>{slide.word}</span>
            </div>
            <div
              data-layer="shadow"
              className={`${styles["dcp-layer"]} ${styles["dcp-shadow"]}`}
            >
              <i />
            </div>
            <div
              data-layer="pack"
              className={`${styles["dcp-layer"]} ${styles["dcp-pack"]}`}
            >
              <Image
                src={asset(slide.pack)}
                alt=""
                draggable={false}
                width={imageSizes[slide.pack].width}
                height={imageSizes[slide.pack].height}
                loading="eager"
                {...(slideIndex === 0 ? { fetchPriority: "high" as const } : {})}
              />
            </div>
            {slide.props.map((prop, propIndex) => {
              const [x, y, size, turn] = propPositions[propIndex];
              const period = 3.2 + ((slideIndex * 5 + propIndex * 7) % 19) / 10;
              const delay = -(propIndex * 0.63 + slideIndex * 0.31);
              const propStyle: CSSVars = {
                "--x": `${x}%`,
                "--y": `${y}%`,
                "--size": `${size}%`,
                "--turn": `${turn}deg`,
                "--period": `${period}s`,
                "--delay": `${delay}s`,
              };
              return (
                <div
                  key={`${slide.word}-${prop}-${propIndex}`}
                  data-layer={propIndex < 5 ? "prop" : "near"}
                  className={`${styles["dcp-layer"]} ${styles["dcp-object"]} ${styles[`dcp-object-${propIndex}`]}`}
                  style={propStyle}
                >
                  <Image
                    src={asset(prop)}
                    alt=""
                    draggable={false}
                    loading="eager"
                    width={imageSizes[prop].width}
                    height={imageSizes[prop].height}
                  />
                </div>
              );
            })}
          </div>
        );
      })}

      <div className={styles["dcp-top"]}>
        <a className={styles["dcp-catalogue"]} href="#products-catalogue" dir="auto">
          Explore products <ArrowDown />
        </a>
        <nav
          ref={tabsRef}
          className={styles["dcp-tabs"]}
          aria-label="Choose a hero slide"
        >
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.word}
              type="button"
              aria-current={activeIndex === slideIndex ? "true" : undefined}
              onClick={() =>
                goTo(
                  slideIndex,
                  slideIndex > current ? 1 : -1,
                )
              }
            >
              {slide.word}
            </button>
          ))}
        </nav>
        <button
          className={`${styles["dcp-circle"]} ${styles["dcp-pause"]}`}
          type="button"
          lang="en"
          aria-label={shouldPause ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setUserPaused((value) => !value)}
        >
          {shouldPause ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>

      <div className={styles["dcp-bottom"]}>
        <div
          className={styles["dcp-caption"]}
          aria-live={shouldPause ? "polite" : "off"}
          aria-atomic="true"
        >
          <div className={styles["dcp-index"]}>
            <strong>{formatIndex(activeIndex)}</strong>
            <span>/</span>
            {formatIndex(slides.length - 1)}
          </div>
          <h2 lang="en">{activeSlide.name}</h2>
          <p lang="en">{activeSlide.copy}</p>
        </div>
        <div className={styles["dcp-controls"]}>
          <button
            type="button"
            className={styles["dcp-circle"]}
            aria-label="Previous slide"
            onClick={() => goTo(current - 1, -1)}
          >
            <ArrowLeft />
          </button>
          {activeSlide.productId ? (
            <button
              type="button"
              className={styles["dcp-cta"]}
              dir="auto"
              aria-label={`View ${activeSlide.name} product information`}
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("open-product", {
                    detail: activeSlide.productId,
                  }),
                )
              }
            >
              Explore product
              <ArrowUpRight />
            </button>
          ) : (
            <button
              className={styles["dcp-cta"]}
              disabled
              title="Product detail link pending catalogue verification"
            >
              Explore product
              <ArrowUpRight />
            </button>
          )}
          <button
            type="button"
            className={styles["dcp-circle"]}
            aria-label="Next slide"
            onClick={() => goTo(current + 1, 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

