const words = [
  "Micronutrient Fertilisers",
  "Beneficial Elemental Fertiliser",
  "Speciality NPK and Micronutrient Fertilizer",
  "Nutrient Based Plant Protector",
  "Biostimulant Series",
  "Biofertilizers",
  "Biopesticides",
  "Adjuvant",
  "Insecticides & Pesticides",
];

export default function Marquee() {
  const content = [...words, ...words];

  return (
    <div
      className="overflow-hidden border-y border-[#0e3b2a]/10 bg-white py-6 md:py-8"
      aria-label="Dhruv AgriTech capabilities"
    >
      <div className="marquee-track whitespace-nowrap text-[clamp(2rem,5.5vw,5.25rem)] font-bold leading-none tracking-[-0.03em] text-[var(--deep)]">
        {content.map((word, i) => (
          <span
            key={`${word}-${i}`}
            aria-hidden={i >= words.length}
            className={
              i % 2 === 0
                ? "text-[var(--deep)]"
                : "text-transparent [-webkit-text-stroke:1.5px_var(--deep)]"
            }
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
