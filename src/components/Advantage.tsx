import Link from "next/link";

const items = [
  {
    title: "Crop Nutrition Technologies",
    text: "Advanced crop nutrition and bio-stimulant solutions developed to support healthier crops, stronger growth, and improved nutrient efficiency.",
    href: "/products",
    cta: "Browse all products",
  },
  {
    title: "Manufacturing Excellence",
    text: "Modern production capabilities and quality-driven processes designed to ensure consistency, reliability, and product integrity.",
    href: "/about-us/manufacturing-and-research#manufacturing",
    cta: "Inside Our Facility",
  },
  {
    title: "Research & Innovation",
    text: "Scientific research, product development, and field validation focused on creating the next generation of agricultural technologies.",
    href: "/about-us/manufacturing-and-research#research",
    cta: "Explore Innovation",
  },
];

export default function Advantage() {
  return (
    <section id="technology" className="bg-white px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="reveal max-w-4xl">
          <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">
            The Dhruv Advantage
          </p>
          <h2 className="mt-5 font-heading text-[clamp(2.2rem,5.5vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
            Science that supports every{" "}
            <span className="brand-gradient-text">harvest</span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#355445]">
            Backed by research, precision manufacturing, and on-field expertise,
            Dhruv Agritechnologies develops solutions designed to help farmers
            achieve healthier crops, improved productivity, and long-term
            sustainability.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {items.map((item, index) => (
            <article
              key={item.title}
              className="reveal flex h-full flex-col rounded-[36px] border border-[#0e3b2a]/8 bg-[var(--cream)] p-8 shadow-[0_20px_50px_rgba(14,59,42,0.06)]"
            >
              <span className="font-heading text-lg font-semibold text-[var(--mid)]">
                0{index + 1}
              </span>
              <h3 className="mt-8 font-heading text-3xl font-medium leading-tight tracking-[-0.02em] text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mt-5 flex-1 text-base leading-relaxed text-[#355445] md:text-lg">
                {item.text}
              </p>
              <Link
                href={item.href}
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold tracking-[0.08em] text-[var(--deep)] uppercase transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                {item.cta} <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
