"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type GalleryImage = { src: string; alt: string; caption: string };

export default function BrcSpotlightGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % images.length), 3200);
    return () => window.clearInterval(id);
  }, [playing, images.length]);

  const current = images[index];

  return (
    <div className="min-w-0">
      <div className="relative overflow-hidden rounded-[2px] bg-[#dce8d6]">
        <div className="relative aspect-[4/3] w-full">
          {images.map((image, i) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              className={`object-cover transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
              sizes="(max-width: 1024px) 100vw, 52vw"
              aria-hidden={i !== index}
              priority={i === 0}
            />
          ))}
        </div>
        <div className="absolute bottom-4 right-4 bg-[#0f2a1d]/72 px-3 py-2 font-heading text-sm tracking-[0.08em] text-white">
          0{index + 1} / 0{images.length}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 border-b border-[#0e3b2a]/12 pb-4">
        <p className="font-heading text-[1.05rem] italic leading-snug text-[#355445]">{current.caption}</p>
        <div className="flex shrink-0 items-center gap-1 text-[#355445]">
          <button
            type="button"
            aria-label="Previous photograph"
            onClick={() => { setPlaying(false); setIndex((i) => (i - 1 + images.length) % images.length); }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#0e3b2a]/6 hover:text-[var(--deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#72B52C]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true"><path d="M19 12H5m6-5-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause gallery" : "Play gallery"}
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#0e3b2a]/6 hover:text-[var(--deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#72B52C]"
          >
            {playing ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true"><path d="M9 6v12M15 6v12" strokeLinecap="round" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M8 6.5v11l9-5.5-9-5.5Z" /></svg>
            )}
          </button>
          <button
            type="button"
            aria-label="Next photograph"
            onClick={() => { setPlaying(false); setIndex((i) => (i + 1) % images.length); }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#0e3b2a]/6 hover:text-[var(--deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#72B52C]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            aria-label={image.caption}
            aria-pressed={i === index}
            onClick={() => { setPlaying(false); setIndex(i); }}
            className={`relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#dce8d6] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#72B52C] ${i === index ? "ring-2 ring-[var(--deep)] ring-offset-2 ring-offset-[var(--cream)] opacity-100" : "opacity-55 hover:opacity-90"}`}
          >
            <Image src={image.src} alt="" fill className="object-cover" sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  );
}
