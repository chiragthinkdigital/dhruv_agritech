export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#132a18]">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster=""
        aria-hidden="true"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[#0f2415]/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f2415]/55 via-transparent to-[#0f2415]/60" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-24 text-center text-white">
        <p className="mb-6 text-[12px] font-semibold tracking-[0.28em] uppercase text-white/80">
          Dhruv AgriTech
        </p>
        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          An Indian Crop Nutrition Manufacturer. A Partner to Agriculture
          Worldwide.
        </h1>
        <p className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">
          Across borders, across seasons, united by the purpose of growing
          better.
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-white/70">
        <span className="text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <span className="h-10 w-px bg-white/40" />
      </div>
    </section>
  );
}
