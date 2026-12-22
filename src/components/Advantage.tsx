import Image from "next/image";
import Link from "next/link";

const items = [
  {
    title: "Crop Nutrition Technologies",
    text: "Advanced crop nutrition and bio-stimulant solutions developed to support healthier crops, stronger growth, and improved nutrient efficiency.",
    href: "/products",
    cta: "Browse all products",
    image: "/images/Crop Nutrition Technologies.png",
    alt: "Crop nutrition products and field application representing Dhruv Agritechnologies crop nutrition technologies",
  },
  {
    title: "Manufacturing Excellence",
    text: "Modern production capabilities and quality-driven processes designed to ensure consistency, reliability, and product integrity.",
    href: "/about-us/manufacturing-and-research#manufacturing",
    cta: "Inside our facility",
    image: "/images/Manufacturing Excellence.png",
    alt: "Modern manufacturing facility representing Dhruv Agritechnologies production excellence",
  },
  {
    title: "Research & Innovation",
    text: "Scientific research, product development, and field validation focused on creating the next generation of agricultural technologies.",
    href: "/about-us/manufacturing-and-research#research",
    cta: "Explore innovation",
    image: "/images/Research & Innovation.png",
    alt: "Agricultural research and product development representing Dhruv Agritechnologies innovation",
  },
];

export default function Advantage() {
  return (
    <section
      id="technology"
      className="bg-[#0C2A1C] px-[5vw] py-[56px] text-white"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="max-w-[760px]">
          <h2 className="font-heading text-[clamp(34px,4.6vw,60px)] font-medium leading-[1.05] tracking-[-0.025em] text-white">
            Science that supports every harvest
          </h2>
          <p className="mt-6 text-[18px] leading-[1.55] text-white/85">
            Backed by research, precision manufacturing, and on-field expertise,
            Dhruv Agritechnologies develops solutions designed to help farmers
            achieve healthier crops, improved productivity, and long-term
            sustainability.
          </p>
        </div>

        <div className="mt-[40px]">
          {items.map((item, index) => {
            const imageLeft = index === 1;
            return (
              <article
                key={item.title}
                className={`grid grid-cols-1 border-t border-white/25 py-[28px] min-[850px]:items-stretch ${
                  imageLeft
                    ? "min-[850px]:grid-cols-[1fr_1.5fr]"
                    : "min-[850px]:grid-cols-[1.5fr_1fr]"
                }`}
              >
                <div
                  className={`relative min-h-[240px] overflow-hidden rounded-[8px] min-[850px]:min-h-[340px] ${
                    imageLeft ? "min-[850px]:order-1" : "min-[850px]:order-2"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 849px) 90vw, 40vw"
                  />
                </div>

                <div
                  className={`flex flex-col justify-center px-0 py-[40px] min-[850px]:px-[5vw] ${
                    imageLeft ? "min-[850px]:order-2" : "min-[850px]:order-1"
                  }`}
                >
                  <h3 className="font-heading text-[clamp(24px,2.8vw,38px)] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-5 max-w-[640px] text-[18px] leading-[1.55] text-white/82">
                    {item.text}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-7 inline-flex w-fit items-center text-[18px] font-semibold text-white underline decoration-white/70 underline-offset-[5px] transition-colors hover:text-[#CFE8A8] hover:decoration-[#CFE8A8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#72B52C]"
                  >
                    {item.cta}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
