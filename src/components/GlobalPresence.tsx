"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import land110m from "world-atlas/land-110m.json";
import world from "@svg-maps/world";
import IndiaCropMap from "@/components/IndiaCropMap";

type WorldLocation = { id: string; name: string; path: string };
const worldLocations = world.locations as WorldLocation[];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const globalCountries = [
  { name: "Ukraine", id: "ua" },
  { name: "Egypt", id: "eg" },
  { name: "Sudan", id: "sd" },
  { name: "Kenya", id: "ke" },
  { name: "Tanzania", id: "tz" },
  { name: "Angola", id: "ao" },
  { name: "Zambia", id: "zm" },
  { name: "Zimbabwe", id: "zw" },
  { name: "Mozambique", id: "mz" },
  { name: "Madagascar", id: "mg" },
  { name: "South Africa", id: "za" },
] as const;

type GlobalCountry = (typeof globalCountries)[number];
const globalCountryIds = new Set<string>(globalCountries.map((c) => c.id));
const globalCountryNameById = new Map<string, string>(globalCountries.map((c) => [c.id, c.name]));

const indiaStates = [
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
  { place: "Valencia, Spain", detail: "Indian delegation at the International Bio-Stimulant Summit A 2024" },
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

const indiaPoint = projectedLocations.find((location) => location.name === "India");

function routePath(from: { x: number; y: number }, to: { x: number; y: number }, lift: number) {
  const mx = (from.x + to.x) / 2;
  const my = Math.min(from.y, to.y) - lift;
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

const routes = indiaPoint
  ? [
      { from: "Dubai", d: routePath(projectedLocations.find((l) => l.name === "Dubai")!, indiaPoint, 80) },
      { from: "Sudan", d: routePath(projectedLocations.find((l) => l.name === "Sudan")!, indiaPoint, 150) },
      { from: "Zimbabwe", d: routePath(projectedLocations.find((l) => l.name === "Zimbabwe")!, indiaPoint, 120) },
    ]
  : [];

function WorldNetworkMap({
  activeCountry,
  onActiveCountryChange,
}: {
  activeCountry: string | null;
  onActiveCountryChange: (name: string | null) => void;
}) {
  return (
    <div className="w-full">
      <svg
        viewBox={world.viewBox}
        className="block h-auto w-full"
        role="img"
        aria-label="World map showing countries in Dhruv Agritechnologies network"
      >
        <rect x="0" y="0" width="1010" height="666" fill="#f6faf3" />
        {worldLocations.map((loc) => {
          const isIndia = loc.id === "in";
          const isNetwork = globalCountryIds.has(loc.id);
          const name = isIndia ? "India" : (globalCountryNameById.get(loc.id) || loc.name);
          const active = activeCountry === name;
          const interactive = isIndia || isNetwork;
          let fill = "#e7eee4";
          if (isIndia) fill = active ? "#1f6a45" : "#2f7a52";
          else if (isNetwork) fill = active ? "#9ec779" : "#b9d98a";
          const stroke = isIndia ? "#1a5a3d" : isNetwork ? (active ? "#5f8f45" : "#8fb56a") : "#d7dfd2";
          return (
            <path
              key={loc.id}
              d={loc.path}
              fill={fill}
              stroke={stroke}
              strokeWidth={isIndia || active ? 0.9 : 0.45}
              style={{ transition: "fill 180ms ease, stroke 180ms ease", cursor: interactive ? "pointer" : "default" }}
              onMouseEnter={() => interactive && onActiveCountryChange(name)}
              onMouseLeave={() => interactive && onActiveCountryChange(null)}
              onFocus={() => interactive && onActiveCountryChange(name)}
              onBlur={() => interactive && onActiveCountryChange(null)}
              tabIndex={interactive ? 0 : -1}
              role={interactive ? "button" : undefined}
              aria-label={interactive ? `${name}, network country` : undefined}
              aria-pressed={interactive ? active : undefined}
            />
          );
        })}
      </svg>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 px-1 text-sm text-[#355445]">
        <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-[#2f7a52]" aria-hidden="true" />India</span>
        <span className="inline-flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-[#b9d98a] border border-[#8fb56a]" aria-hidden="true" />Countries in our network</span>
      </div>
    </div>
  );
}

export default function GlobalPresence() {
  const [activeIndiaState, setActiveIndiaState] = useState<string | null>(null);
  const [activeCountry, setActiveCountry] = useState<string | null>(null);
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
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">India network</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Our Network{" "}
              <span className="brand-gradient-text">in India.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#355445]">
              Our domestic presence spans key agricultural states, supported by our corporate office in Nashik, Maharashtra.
            </p>
          </div>
          <div className="mt-10 grid gap-10 min-[900px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] min-[900px]:items-start">
            <div className="reveal min-w-0 overflow-hidden rounded-[32px] border border-[#0e3b2a]/10 bg-[linear-gradient(180deg,#fbfdf8_0%,#f2f8ec_100%)] px-3 py-4 sm:px-6 sm:py-5">
              <IndiaCropMap
                title="Network in India"
                activeState={activeIndiaState}
                onActiveStateChange={setActiveIndiaState}
                showLabels={true}
              />
            </div>
            <article className="reveal rounded-[28px] border border-[#0e3b2a]/10 bg-[var(--cream)] p-8">
              <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">States we serve</p>
              <p className="mt-4 font-heading text-4xl font-medium tracking-[-0.03em] text-[var(--ink)]">14</p>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#355445]">
                {indiaStates.map((state) => {
                  const active = activeIndiaState === state;
                  return (
                    <li key={state}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndiaState(state)}
                        onMouseLeave={() => setActiveIndiaState(null)}
                        onFocus={() => setActiveIndiaState(state)}
                        onBlur={() => setActiveIndiaState(null)}
                        aria-pressed={active}
                        className={`w-full rounded-md px-2 py-1.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)] ${active ? "bg-[#dcebc8] font-semibold text-[var(--ink)]" : "hover:bg-[#e8f1df] hover:text-[var(--ink)]"}`}
                      >
                        {state}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 border-t border-[var(--deep)]/10 pt-6">
                <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">India base</p>
                <p className="mt-3 text-sm leading-relaxed text-[#355445]">Corporate office in Nashik, Maharashtra, with manufacturing at MIDC Shinde, Nashik.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Global network</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Our Global{" "}
              <span className="brand-gradient-text">Presence.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#355445]">
              Dhruv works with overseas business partners across markets marked on the company network.
            </p>
          </div>
          <div className="mt-10 grid gap-10 min-[900px]:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] min-[900px]:items-start">
            <div className="reveal min-w-0 overflow-hidden rounded-[32px] border border-[#0e3b2a]/10 bg-white px-3 py-4 sm:px-6 sm:py-6">
              <div className="mb-4 px-1">
                <p className="font-heading text-xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">Network across the world</p>
              </div>
              <WorldNetworkMap activeCountry={activeCountry} onActiveCountryChange={setActiveCountry} />
            </div>
            <article className="reveal rounded-[28px] border border-[#0e3b2a]/10 bg-white p-8">
              <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Countries in our network</p>
              <p className="mt-4 font-heading text-4xl font-medium tracking-[-0.03em] text-[var(--ink)]">11</p>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#355445]">
                {globalCountries.map((country) => {
                  const active = activeCountry === country.name;
                  return (
                    <li key={country.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveCountry(country.name)}
                        onMouseLeave={() => setActiveCountry(null)}
                        onFocus={() => setActiveCountry(country.name)}
                        onBlur={() => setActiveCountry(null)}
                        aria-pressed={active}
                        className={`w-full rounded-md px-2 py-1.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)] ${active ? "bg-[#dcebc8] font-semibold text-[var(--ink)]" : "hover:bg-[#e8f1df] hover:text-[var(--ink)]"}`}
                      >
                        {country.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-8 border-t border-[var(--deep)]/10 pt-6 text-sm leading-relaxed text-[#355445]">
                For current distributor coverage, product registration and availability in a specific country, please contact Dhruv.
              </p>
            </article>
          </div>

          <div className="mt-14">
            <div className="reveal max-w-3xl">
              <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Documented visits and events</p>
              <h3 className="mt-5 font-heading text-[clamp(1.8rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--ink)]">
                Local roots.{" "}
                <span className="brand-gradient-text">International engagement.</span>
              </h3>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {visits.map((visit) => (
                <article key={visit.place + visit.detail} className="reveal rounded-[24px] border border-[#0e3b2a]/10 bg-white p-7">
                  <p className="font-heading text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">{visit.place}</p>
                  <p className="mt-3 text-base leading-relaxed text-[#355445]">{visit.detail}</p>
                </article>
              ))}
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
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28">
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
