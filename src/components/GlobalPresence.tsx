import Image from "next/image";
import Link from "next/link";
import { geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import land110m from "world-atlas/land-110m.json";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const countries = [
  "Ukraine",
  "Egypt",
  "Sudan",
  "Kenya",
  "Tanzania",
  "Angola",
  "Zambia",
  "Zimbabwe",
  "Mozambique",
  "Madagascar",
  "South Africa",
];

const states = [
  "Himachal Pradesh",
  "Punjab",
  "Uttarakhand",
  "Uttar Pradesh",
  "Rajasthan",
  "Sikkim",
  "Gujarat",
  "Madhya Pradesh",
  "Odisha",
  "Maharashtra",
  "Telangana",
  "Karnataka",
  "Andhra Pradesh",
  "Tamil Nadu",
];

const visits = [
  { place: "Sudan", detail: "Overseas business associates visit" },
  { place: "Zimbabwe", detail: "Business partner and Ministry of Agriculture visit" },
  { place: "Valencia, Spain", detail: "Indian delegation at the International Bio-Stimulant Summit · 2024" },
  { place: "Dubai", detail: "International Crop Science Conference & Exhibition" },
];

const pathways = [
  {
    title: "Dealer / Distributor",
    body: "For agricultural dealers, wholesalers and regional distributors.",
    href: "/contact?partnership=distributor&market=IN#business-enquiry",
  },
  {
    title: "International Business",
    body: "For importers, overseas distributors and international buyers.",
    href: "/contact?partnership=international&market=IN#business-enquiry",
  },
  {
    title: "Bulk & Institutional Supply",
    body: "For institutional buyers, procurement teams and large-scale businesses.",
    href: "/contact?partnership=bulk&market=IN#business-enquiry",
  },
];

const steps = [
  { number: "01", title: "Choose your pathway", body: "Select the business relationship that fits your market and goals." },
  { number: "02", title: "Requirement", body: "Capture your product interests, business context and indicative needs." },
  { number: "03", title: "Review", body: "Check the details before sharing your enquiry with our team." },
  { number: "04", title: "Business discussion", body: "Connect with the right team for the next conversation." },
];

const projection = geoOrthographic().scale(640).translate([0, 0]).rotate([-52, 40]).clipAngle(90);
const path = geoPath(projection);
const landFeature = feature(land110m as never, (land110m as { objects: { land: unknown } }).objects.land as never);
const landPath = path(landFeature) ?? "";
const graticulePath = path(geoGraticule10()) ?? "";

const locations = [
  { name: "India", coordinates: [78, 20] as [number, number], r: 11, labelDy: 30 },
  { name: "Dubai", coordinates: [55.3, 25.2] as [number, number], r: 8, labelDy: 26 },
  { name: "Sudan", coordinates: [30, 15] as [number, number], r: 8, labelDy: 26 },
  { name: "Zimbabwe", coordinates: [30, -19] as [number, number], r: 8, labelDy: 26 },
];

const projectedLocations = locations.map((location) => {
  const point = projection(location.coordinates);
  return {
    ...location,
    x: point?.[0] ?? 0,
    y: point?.[1] ?? 0,
  };
});

const india = projectedLocations.find((location) => location.name === "India");

function routePath(from: { x: number; y: number }, to: { x: number; y: number }, lift: number) {
  const mx = (from.x + to.x) / 2;
  const my = Math.min(from.y, to.y) - lift;
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

const routes = india
  ? [
      { from: "Dubai", d: routePath(projectedLocations.find((l) => l.name === "Dubai")!, india, 80) },
      { from: "Sudan", d: routePath(projectedLocations.find((l) => l.name === "Sudan")!, india, 150) },
      { from: "Zimbabwe", d: routePath(projectedLocations.find((l) => l.name === "Zimbabwe")!, india, 120) },
    ]
  : [];

export default function GlobalPresence() {
  return (
    <div className="bg-[var(--cream)] pt-24">
      <section className="overflow-hidden bg-[#fbfdf8] pt-8 md:pt-10">
        <div className="mx-auto w-full max-w-[900px] px-6 text-center">
          <h1 className="mx-auto max-w-[860px] font-heading text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0f2a1d] md:text-[52px]">
            From India to Global Agricultural Markets.
          </h1>
          <p className="mx-auto mt-4 max-w-[680px] text-base leading-[1.7] text-[#33503f] md:text-[18px]">
            Dhruv works with business partners in India and overseas. The company has welcomed visitors from Sudan
            and Zimbabwe and taken part in an international exhibition in Dubai.
          </p>
        </div>
        <div className="pt-4 md:pt-6">
          <svg
            viewBox="-700 -700 1400 820"
            preserveAspectRatio="xMidYMin slice"
            className="block h-[54svh] min-h-[320px] w-full md:h-[72svh]"
            role="img"
            aria-label="Globe linking India with Dubai, Sudan and Zimbabwe"
          >
            <defs>
              <style>{`
                .globe-route-travel {
                  stroke-dasharray: 18 82;
                  stroke-dashoffset: 100;
                  animation: globe-route 2.6s linear infinite;
                }
                @keyframes globe-route {
                  from { stroke-dashoffset: 100; }
                  to { stroke-dashoffset: 0; }
                }
                @media (prefers-reduced-motion: reduce) {
                  .globe-route-travel { animation: none; display: none; }
                }
              `}</style>
            </defs>
            <circle cx="0" cy="0" r="668" fill="#dff0e3" />
            <circle cx="0" cy="0" r="640" fill="#c4e4e0" />
            <path d={graticulePath} fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1" />
            <path d={landPath} fill="#4f9f4a" stroke="#d9efc9" strokeWidth="1.5" />
            {routes.map((route) => (
              <g key={route.from}>
                <path d={route.d} fill="none" stroke="#e8a020" strokeWidth="2.5" strokeDasharray="4 7" strokeLinecap="round" />
                <path d={route.d} fill="none" stroke="#c97a00" strokeWidth="3.5" strokeLinecap="round" pathLength={100} className="globe-route-travel" />
              </g>
            ))}
            {projectedLocations.map((location) => {
              const labelWidth = location.name === "Zimbabwe" ? 118 : location.name === "India" ? 74 : 78;
              const labelHeight = 36;
              const labelX = location.x - labelWidth / 2;
              const labelY = location.y + location.labelDy;
              return (
                <g key={location.name}>
                  <circle cx={location.x} cy={location.y} r={location.r} fill="#e8a020" stroke="#ffffff" strokeWidth="3" />
                  <rect
                    x={labelX}
                    y={labelY}
                    width={labelWidth}
                    height={labelHeight}
                    rx="18"
                    fill={location.name === "India" ? "#0f2a1d" : "#ffffff"}
                    stroke={location.name === "India" ? "#0f2a1d" : "rgba(15,42,29,0.12)"}
                  />
                  <text
                    x={location.x}
                    y={labelY + 24}
                    textAnchor="middle"
                    fontSize="20"
                    fontWeight="600"
                    fill={location.name === "India" ? "#ffffff" : "#0f2a1d"}
                    fontFamily="var(--font-source-sans-3), Arial, Helvetica, sans-serif"
                  >
                    {location.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Network map</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Business Network In Overseas{" "}
              <span className="brand-gradient-text">&amp; Within India.</span>
            </h2>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start">
            <figure className="reveal overflow-hidden rounded-[32px] border border-[#0e3b2a]/10 bg-[var(--cream)]">
              <Image
                src="/media/maps/brochure-network-page-32.png"
                alt="Brochure map showing Dhruv Agritechnologies overseas network and state-level presence in India"
                width={1600}
                height={1100}
                className="h-auto w-full"
                sizes="(max-width: 1024px) 100vw, 65vw"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--deep)]/10 px-5 py-4 text-sm text-[#5a6f61]">
                <span>Brochure page 32 artwork reproduced from the company brochure.</span>
                <a
                  href="/media/maps/brochure-network-page-32.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Open map at full size
                </a>
              </figcaption>
            </figure>
            <div className="grid gap-5">
              <article className="reveal rounded-[28px] bg-[#0f2a1d] p-8 text-white">
                <p className="text-sm font-bold tracking-[0.16em] text-[#cfe0d5] uppercase">Countries marked on the brochure map</p>
                <p className="mt-4 font-heading text-4xl font-medium tracking-[-0.03em]">11</p>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#d5e5da]">
                  {countries.map((country) => (
                    <li key={country}>{country}</li>
                  ))}
                </ul>
              </article>
              <article className="reveal rounded-[28px] border border-[#0e3b2a]/10 bg-[var(--cream)] p-8">
                <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">States marked on the brochure map</p>
                <p className="mt-4 font-heading text-4xl font-medium tracking-[-0.03em] text-[var(--ink)]">14</p>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#355445]">
                  {states.map((state) => (
                    <li key={state}>{state}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="reveal rounded-[28px] bg-white p-8 md:p-10">
              <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Corporate Office</p>
              <h2 className="mt-4 font-heading text-3xl font-medium tracking-[-0.03em] text-[var(--ink)]">Nashik, Maharashtra</h2>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                Dhruv Corporate Building, Gut No. 135, Near Vinchur Gavali Phata, Adgaon Sayyad Pimpri Road, Tal &amp; Dist. Nashik – 422003, Maharashtra, India.
              </p>
            </article>
            <article className="reveal rounded-[28px] bg-[#0f2a1d] p-8 text-white md:p-10">
              <p className="text-sm font-bold tracking-[0.16em] text-[#cfe0d5] uppercase">Manufacturing Unit</p>
              <h2 className="mt-4 font-heading text-3xl font-medium tracking-[-0.03em]">MIDC Shinde, Nashik</h2>
              <p className="mt-5 text-base leading-relaxed text-[#d5e5da]">
                Gut No. 466/A/3/12, MIDC Shinde, Naygaon Road, Nashik – 422102, Maharashtra, India.
              </p>
            </article>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="reveal rounded-[28px] border border-[#0e3b2a]/10 bg-white p-8 md:p-10">
              <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">India-wide market presence</p>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                The brochure states market presence across the entire country (p. 2). The state map and its pins are reproduced from p. 32.
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#355445] sm:grid-cols-3">
                {states.map((state) => (
                  <li key={state}>{state}</li>
                ))}
              </ul>
            </article>
            <article className="reveal rounded-[28px] border border-[#0e3b2a]/10 bg-white p-8 md:p-10">
              <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Overseas Network</p>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                The overseas map is reproduced from the brochure. Visits and events are listed separately; they are not claims of local Dhruv offices.
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#355445] sm:grid-cols-3">
                {countries.map((country) => (
                  <li key={country}>{country}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Documented visits and events</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Local roots.{" "}
              <span className="brand-gradient-text">International engagement.</span>
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-[#355445]">
              For current distributor coverage, product registration and availability in a specific country, please contact Dhruv.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {visits.map((visit) => (
              <article key={visit.place + visit.detail} className="reveal rounded-[24px] border border-[#0e3b2a]/10 bg-[var(--cream)] p-7">
                <p className="font-heading text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">{visit.place}</p>
                <p className="mt-3 text-base leading-relaxed text-[#355445]">{visit.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">B2B Partnership Centre</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Better agriculture.{" "}
              <span className="brand-gradient-text">Stronger partnerships.</span>
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-[#355445]">
              From regional distribution to international crop nutrition opportunities, find a business pathway that matches your ambitions.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pathways.map((pathway) => (
              <Link
                key={pathway.title}
                href={pathway.href}
                className="reveal group flex min-w-0 flex-col rounded-[28px] border border-[#0e3b2a]/10 bg-white p-8 transition-colors hover:border-[var(--mid)]/40 hover:bg-[var(--cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                <p className="text-[11px] font-bold tracking-[0.18em] text-[var(--mid)] uppercase">Business pathway</p>
                <h3 className="mt-4 font-heading text-[1.8rem] font-medium leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
                  {pathway.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#355445]">{pathway.body}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--deep)]">
                  Build enquiry <span className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"><ArrowIcon /></span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="reveal rounded-[24px] bg-white p-7">
                <p className="text-sm font-bold tracking-[0.14em] text-[var(--mid)]">{step.number}</p>
                <h3 className="mt-4 font-heading text-xl font-medium tracking-[-0.02em] text-[var(--ink)]">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#355445]">{step.body}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-12 flex flex-col gap-6 rounded-[32px] bg-[#0f2a1d] px-8 py-10 md:flex-row md:items-end md:justify-between md:px-10">
            <div className="max-w-3xl">
              <p className="text-sm font-bold tracking-[0.2em] text-[#cfe0d5] uppercase">Let’s turn a business interest into a conversation</p>
              <h3 className="mt-4 font-heading text-[clamp(1.8rem,3.5vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                Connect with the right team.
              </h3>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact?partnership=distributor&market=IN#business-enquiry" className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:bg-[#eef5ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]">
                Start an enquiry <ArrowIcon />
              </Link>
              <a href="mailto:dhruvagritechnologies@gmail.com" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]">
                Email Our Team
              </a>
              <a href="tel:+918830026106" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]">
                Call Now
              </a>
              <a href="https://wa.me/918830026106" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
