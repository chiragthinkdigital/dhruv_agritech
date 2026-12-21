"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { productCategories, products } from "@/data/products";

type Purpose =
  | "Dealer / Distributor"
  | "International Business"
  | "Bulk & Institutional Supply"
  | "Product information"
  | "Technical Support"
  | "General Business";

type FormData = {
  purpose: Purpose;
  market: string;
  territory: string;
  businessType: string;
  experience: string;
  productSelection: string[];
  otherProduct: string;
  requirements: string;
  timeframe: string;
  fullName: string;
  organisation: string;
  email: string;
  phone: string;
  country: string;
  message: string;
};

const purposeOptions: Purpose[] = [
  "Dealer / Distributor",
  "International Business",
  "Bulk & Institutional Supply",
  "Product information",
  "Technical Support",
  "General Business",
];

const businessTypes = ["Dealer / retailer", "Distributor", "Wholesaler", "Agri-input company", "Other"];
const experienceOptions = ["0–2 years", "2–5 years", "5–10 years", "10+ years"];
const timeframeOptions = ["Exploring options", "Within 1 month", "1–3 months", "3+ months"];
const steps = ["Business requirements", "Business & contact details", "Review & submit"];

function departmentForPurpose(purpose: Purpose) {
  switch (purpose) {
    case "Dealer / Distributor":
      return "Domestic Sales";
    case "International Business":
      return "Export / International Sales";
    case "Bulk & Institutional Supply":
      return "Institutional Sales";
    case "Product information":
      return "Product Support";
    case "Technical Support":
      return "Technical Team";
    case "General Business":
      return "Business Enquiries";
  }
}

function purposeFromParam(value: string | null): Purpose {
  if (value === "international") return "International Business";
  if (value === "bulk") return "Bulk & Institutional Supply";
  return "Dealer / Distributor";
}

function marketFromParam(value: string | null) {
  if (!value) return "India";
  if (value.toUpperCase() === "IN") return "India";
  return value;
}

function showBusinessFields(purpose: Purpose) {
  return purpose === "Dealer / Distributor" || purpose === "International Business" || purpose === "Bulk & Institutional Supply";
}

export default function BusinessEnquiry() {
  const searchParams = useSearchParams();
  const initialPurpose = purposeFromParam(searchParams.get("partnership"));
  const initialMarket = marketFromParam(searchParams.get("market"));

  const [step, setStep] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState("All products");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState<FormData>({
    purpose: searchParams.get("partnership") ? initialPurpose : "Dealer / Distributor",
    market: initialMarket,
    territory: "",
    businessType: "",
    experience: "",
    productSelection: [],
    otherProduct: "",
    requirements: "",
    timeframe: "Exploring options",
    fullName: "",
    organisation: "",
    email: "",
    phone: "",
    country: initialMarket === "India" ? "India" : "",
    message: "",
  });

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = categoryFilter === "All products" || product.category === categoryFilter;
      const matchesQuery =
        !query ||
        product.displayName.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [categoryFilter, search]);

  const selectedProductNames = useMemo(() => {
    const names = products
      .filter((product) => data.productSelection.includes(product.slug))
      .map((product) => product.displayName);
    if (data.productSelection.includes("other-not-sure")) {
      names.push(data.otherProduct.trim() ? `Other / not sure: ${data.otherProduct.trim()}` : "Other / not sure");
    }
    return names;
  }, [data.otherProduct, data.productSelection]);

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((current) => ({ ...current, [key]: value }));
    setError("");
    setCopied(false);
  }

  function toggleProduct(slug: string) {
    setData((current) => {
      const exists = current.productSelection.includes(slug);
      return {
        ...current,
        productSelection: exists
          ? current.productSelection.filter((item) => item !== slug)
          : [...current.productSelection, slug],
      };
    });
    setError("");
    setCopied(false);
  }

  function validateStep(currentStep: number) {
    if (currentStep === 1) {
      if (!data.market.trim()) return "Please enter your target market.";
      if (showBusinessFields(data.purpose) && !data.territory.trim()) return "Please enter your territory or distribution coverage.";
      if (showBusinessFields(data.purpose) && !data.businessType) return "Please select a business type.";
      if (showBusinessFields(data.purpose) && !data.experience) return "Please select your distribution experience.";
      if (selectedProductNames.length === 0) return "Please select at least one product or choose Other / not sure.";
      return "";
    }
    if (currentStep === 2) {
      if (!data.fullName.trim()) return "Please enter your full name.";
      if (!data.organisation.trim()) return "Please enter your organisation name.";
      if (!data.email.trim()) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return "Please enter a valid email address.";
      if (!data.phone.trim()) return "Please enter your phone number.";
      if (!data.country.trim()) return "Please enter your country.";
      return "";
    }
    return "";
  }

  function goNext() {
    const message = validateStep(step);
    if (message) {
      setError(message);
      return;
    }
    setStep((current) => Math.min(3, current + 1));
  }

  function goBack() {
    setError("");
    setStep((current) => Math.max(1, current - 1));
  }

  const brief = useMemo(() => {
    const lines = [
      `Purpose: ${data.purpose}`,
      `Suggested department: ${departmentForPurpose(data.purpose)}`,
      `Target market: ${data.market || "-"}`,
      `Territory / distribution coverage: ${data.territory || "-"}`,
      `Business type: ${data.businessType || "-"}`,
      `Distribution experience: ${data.experience || "-"}`,
      `Products required: ${selectedProductNames.join(", ") || "-"}`,
      `Indicative requirements: ${data.requirements || "-"}`,
      `Timeframe: ${data.timeframe || "-"}`,
      "",
      "Contact details",
      `Full name: ${data.fullName || "-"}`,
      `Organisation: ${data.organisation || "-"}`,
      `Email: ${data.email || "-"}`,
      `Phone: ${data.phone || "-"}`,
      `Country: ${data.country || "-"}`,
      `Message: ${data.message || "-"}`,
    ];
    return lines.join("\n");
  }, [data, selectedProductNames]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Business enquiry — ${data.purpose}`);
    const body = encodeURIComponent(brief);
    return `mailto:dhruvagritechnologies@gmail.com?subject=${subject}&body=${body}`;
  }, [brief, data.purpose]);

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
      setError("Copy is not available in this browser. Please use the email button.");
    }
  }

  function submit() {
    const message = validateStep(2);
    if (message) {
      setStep(2);
      setError(message);
      return;
    }
    setSubmitted(true);
    setError("");
    window.location.href = mailtoHref;
  }

  return (
    <div id="business-enquiry" className="reveal rounded-[32px] border border-[#0e3b2a]/10 bg-[var(--cream)] p-6 md:p-8 lg:p-10">
      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((label, index) => {
          const current = index + 1;
          const active = step === current;
          const complete = step > current;
          return (
            <div
              key={label}
              className={`rounded-[20px] border px-5 py-4 ${
                active
                  ? "border-[var(--deep)] bg-white"
                  : complete
                    ? "border-[var(--mid)]/30 bg-[#eef5ea]"
                    : "border-[#0e3b2a]/10 bg-white/60"
              }`}
            >
              <p className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Step {current} of 3</p>
              <p className="mt-2 text-sm font-semibold text-[var(--ink)]">{label}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          {step === 1 && (
            <div>
              <h3 className="font-heading text-3xl font-medium tracking-[-0.03em] text-[var(--ink)]">What are you looking for?</h3>
              <p className="mt-3 text-base leading-relaxed text-[#355445]">Select a purpose to tailor the fields and suggested department.</p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {purposeOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => update("purpose", option)}
                    className={`rounded-[20px] border px-5 py-4 text-left text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)] ${
                      data.purpose === option
                        ? "border-[var(--deep)] bg-white text-[var(--ink)]"
                        : "border-[#0e3b2a]/10 bg-white/70 text-[#355445] hover:border-[var(--mid)]/40 hover:bg-white"
                    }`}
                    aria-pressed={data.purpose === option}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-[var(--ink)]">Your target market *</span>
                  <input
                    value={data.market}
                    onChange={(event) => update("market", event.target.value)}
                    className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                    placeholder="India, Middle East, Africa, Europe..."
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-[var(--ink)]">Territory / distribution coverage {showBusinessFields(data.purpose) ? "*" : "(optional)"}</span>
                  <input
                    value={data.territory}
                    onChange={(event) => update("territory", event.target.value)}
                    className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                    placeholder="State, region or country coverage"
                  />
                </label>
                {showBusinessFields(data.purpose) && (
                  <>
                    <label className="block">
                      <span className="text-sm font-semibold text-[var(--ink)]">Business type *</span>
                      <select
                        value={data.businessType}
                        onChange={(event) => update("businessType", event.target.value)}
                        className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                      >
                        <option value="">Select an option</option>
                        {businessTypes.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-[var(--ink)]">Distribution experience *</span>
                      <select
                        value={data.experience}
                        onChange={(event) => update("experience", event.target.value)}
                        className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                      >
                        <option value="">Select an option</option>
                        {experienceOptions.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </label>
                  </>
                )}
              </div>

              <div className="mt-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[var(--ink)]">Products required *</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#5a6f61]">Select one or more products from our catalogue, or choose Other / not sure.</p>
                  </div>
                  <p className="text-sm font-semibold text-[var(--mid)]">{selectedProductNames.length} selected</p>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
                  <label className="block">
                    <span className="sr-only">Filter category</span>
                    <select
                      value={categoryFilter}
                      onChange={(event) => setCategoryFilter(event.target.value)}
                      className="w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                    >
                      <option value="All products">All products</option>
                      {productCategories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="sr-only">Search products</span>
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      className="w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                      placeholder="Search a product name"
                    />
                  </label>
                </div>
                <div className="mt-4 rounded-[24px] border border-[#0e3b2a]/10 bg-white p-4 md:p-5">
                  <label className="flex cursor-pointer items-start gap-3 rounded-[16px] px-3 py-3 transition-colors hover:bg-[var(--cream)]">
                    <input
                      type="checkbox"
                      checked={data.productSelection.includes("other-not-sure")}
                      onChange={() => toggleProduct("other-not-sure")}
                      className="mt-1 h-4 w-4 rounded border-[#0e3b2a]/30 text-[var(--deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-[var(--ink)]">Other / not sure</span>
                      <span className="mt-1 block text-xs text-[#5a6f61]">Our team will help you choose</span>
                    </span>
                  </label>
                  {data.productSelection.includes("other-not-sure") && (
                    <input
                      value={data.otherProduct}
                      onChange={(event) => update("otherProduct", event.target.value)}
                      className="mt-3 w-full rounded-[14px] border border-[#0e3b2a]/15 bg-[var(--cream)] px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                      placeholder="Tell us what you need, if known"
                    />
                  )}
                  <div className="mt-4 grid max-h-[320px] gap-2 overflow-y-auto pr-1">
                    {filteredProducts.map((product) => (
                      <label key={product.slug} className="flex cursor-pointer items-start gap-3 rounded-[16px] px-3 py-3 transition-colors hover:bg-[var(--cream)]">
                        <input
                          type="checkbox"
                          checked={data.productSelection.includes(product.slug)}
                          onChange={() => toggleProduct(product.slug)}
                          className="mt-1 h-4 w-4 rounded border-[#0e3b2a]/30 text-[var(--deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-[var(--ink)]">{product.displayName}</span>
                          <span className="mt-1 block text-xs text-[#5a6f61]">{product.category}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <label className="block md:col-span-2">
                  <span className="text-sm font-semibold text-[var(--ink)]">Indicative requirements (optional)</span>
                  <textarea
                    value={data.requirements}
                    onChange={(event) => update("requirements", event.target.value)}
                    rows={4}
                    className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                    placeholder="Volumes, crops, grades, application needs or questions"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-[var(--ink)]">Timeframe (optional)</span>
                  <select
                    value={data.timeframe}
                    onChange={(event) => update("timeframe", event.target.value)}
                    className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]"
                  >
                    {timeframeOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="font-heading text-3xl font-medium tracking-[-0.03em] text-[var(--ink)]">Business &amp; contact details</h3>
              <p className="mt-3 text-base leading-relaxed text-[#355445]">Share the details our team needs to respond with the right information.</p>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-[var(--ink)]">Full name *</span>
                  <input value={data.fullName} onChange={(event) => update("fullName", event.target.value)} className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-[var(--ink)]">Organisation *</span>
                  <input value={data.organisation} onChange={(event) => update("organisation", event.target.value)} className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-[var(--ink)]">Email *</span>
                  <input type="email" value={data.email} onChange={(event) => update("email", event.target.value)} className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-[var(--ink)]">Phone *</span>
                  <input value={data.phone} onChange={(event) => update("phone", event.target.value)} className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-[var(--ink)]">Country *</span>
                  <input value={data.country} onChange={(event) => update("country", event.target.value)} className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]" />
                </label>
                <label className="block md:col-span-2">
                  <span className="text-sm font-semibold text-[var(--ink)]">Message (optional)</span>
                  <textarea value={data.message} onChange={(event) => update("message", event.target.value)} rows={5} className="mt-2 w-full rounded-[16px] border border-[#0e3b2a]/15 bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mid)]" placeholder="Tell us more about your requirement" />
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="font-heading text-3xl font-medium tracking-[-0.03em] text-[var(--ink)]">Review &amp; submit</h3>
              <p className="mt-3 text-base leading-relaxed text-[#355445]">Check the details before sharing your enquiry with our team.</p>
              <div className="mt-8 rounded-[24px] border border-[#0e3b2a]/10 bg-white p-6 md:p-7">
                <dl className="grid gap-5 md:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Purpose</dt>
                    <dd className="mt-2 text-sm text-[var(--ink)]">{data.purpose}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Suggested department</dt>
                    <dd className="mt-2 text-sm text-[var(--ink)]">{departmentForPurpose(data.purpose)}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Target market</dt>
                    <dd className="mt-2 text-sm text-[var(--ink)]">{data.market || "-"}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Timeframe</dt>
                    <dd className="mt-2 text-sm text-[var(--ink)]">{data.timeframe || "-"}</dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Products required</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[var(--ink)]">{selectedProductNames.join(", ") || "-"}</dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Contact</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                      {data.fullName} · {data.organisation} · {data.email} · {data.phone} · {data.country}
                    </dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="text-[11px] font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Requirements / message</dt>
                    <dd className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink)]">
                      {data.requirements || data.message ? `${data.requirements}${data.requirements && data.message ? "\n\n" : ""}${data.message}` : "-"}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={submit}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Submit enquiry
                </button>
                <button
                  type="button"
                  onClick={copyBrief}
                  className="inline-flex items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-[var(--cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  {copied ? "Brief copied" : "Copy brief"}
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-[var(--cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  Send via email
                </a>
              </div>
              {submitted && (
                <p className="mt-5 text-sm leading-relaxed text-[var(--mid)]" aria-live="polite">
                  Your email app should open with a prepared enquiry. If it does not, use Copy brief or Send via email.
                </p>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {step > 1 && (
              <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center justify-center rounded-full border border-[#0e3b2a]/20 bg-white px-7 py-4 text-sm font-bold tracking-[0.06em] text-[var(--deep)] uppercase transition-colors hover:border-[var(--deep)] hover:bg-[var(--cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                Back
              </button>
            )}
            {step < 3 && (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center justify-center rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                Continue
              </button>
            )}
            <p className="text-sm text-[#5a6f61]">This starts a conversation, not a dealership offer or a supply commitment.</p>
          </div>
          {error && (
            <p className="mt-4 text-sm font-medium text-[#8a3a2b]" role="alert" aria-live="assertive">
              {error}
            </p>
          )}
        </div>

        <aside className="rounded-[28px] bg-[#0f2a1d] p-7 text-white lg:p-8">
          <p className="text-sm font-bold tracking-[0.16em] text-[#cfe0d5] uppercase">Your enquiry</p>
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#b9ccb8] uppercase">Purpose</p>
              <p className="mt-2 font-heading text-2xl font-medium tracking-[-0.02em]">{data.purpose}</p>
              <p className="mt-2 text-sm text-[#d5e5da]">Suggested department: {departmentForPurpose(data.purpose)}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#b9ccb8] uppercase">Target market</p>
              <p className="mt-2 text-sm text-[#d5e5da]">{data.market || "-"}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#b9ccb8] uppercase">Products</p>
              <p className="mt-2 text-sm leading-relaxed text-[#d5e5da]">
                {selectedProductNames.length > 0 ? selectedProductNames.slice(0, 6).join(", ") + (selectedProductNames.length > 6 ? ` +${selectedProductNames.length - 6} more` : "") : "No products selected yet"}
              </p>
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#b9ccb8] uppercase">Direct contact</p>
              <a href="mailto:dhruvagritechnologies@gmail.com" className="mt-3 block text-sm text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#d7e9bf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]">
                dhruvagritechnologies@gmail.com
              </a>
              <a href="tel:+918830026106" className="mt-3 block text-sm text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#d7e9bf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7e9bf]">
                +91 88300 26106
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
