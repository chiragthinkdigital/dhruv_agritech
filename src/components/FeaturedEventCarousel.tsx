"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type FeaturedEventImage = { src: string; alt: string };

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FeaturedEventCarousel({
  images,
}: {
  images: FeaturedEventImage[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setIndex((current) => (current + 1) % images.length),
      3500,
    );
    return () => window.clearInterval(id);
  }, [paused, images.length]);

  const showPrevious = () =>
    setIndex((current) => (current - 1 + images.length) % images.length);
  const showNext = () =>
    setIndex((current) => (current + 1) % images.length);

  return (
    <div
      className="reveal flex w-full min-w-0 items-center gap-2 sm:gap-4 lg:translate-x-6 xl:translate-x-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <button
        type="button"
        onClick={showPrevious}
        aria-label="Previous featured event photo"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--mid)]/30 bg-white text-[var(--deep)] transition-colors hover:border-[var(--mid)] hover:bg-[var(--mid)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)] sm:h-14 sm:w-14"
      >
        <Chevron direction="left" />
      </button>

      <div className="min-w-0 flex-1 border-[10px] border-[var(--mid)] bg-white sm:border-[14px]">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
          {images.map((image, i) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              className={`object-cover transition-opacity duration-500 ease-out ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
              sizes="(max-width: 1024px) 90vw, 55vw"
              aria-hidden={i !== index}
              priority={i === 0}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={showNext}
        aria-label="Next featured event photo"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[var(--mid)]/30 bg-white text-[var(--deep)] transition-colors hover:border-[var(--mid)] hover:bg-[var(--mid)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)] sm:h-14 sm:w-14"
      >
        <Chevron direction="right" />
      </button>
    </div>
  );
}
