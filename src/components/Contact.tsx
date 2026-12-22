import Link from "next/link";
import { Suspense } from "react";
import BusinessEnquiry from "@/components/BusinessEnquiry";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-[34px] w-[34px]" aria-hidden="true">
      <path d="M3 7.5 12 13l9-5.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="3" y="5" width="18" height="14" rx="2.25" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-[34px] w-[34px]" aria-hidden="true">
      <path d="M8.5 4.5h-2A2 2 0 0 0 4.5 6.5c0 7.18 5.82 13 13 13a2 2 0 0 0 2-2v-2a1.5 1.5 0 0 0-1.03-1.42l-2.82-.94a1.5 1.5 0 0 0-1.7.52l-.78 1a9.5 9.5 0 0 1-4.33-4.33l1-.78a1.5 1.5 0 0 0 .52-1.7l-.94-2.82A1.5 1.5 0 0 0 8.5 4.5Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-[34px] w-[34px]" aria-hidden="true">
      <path d="M8 10h8M8 14h5" strokeLinecap="round" />
      <path d="M12 3.75a8.25 8.25 0 0 0-7.15 12.36L4 20l3.98-.82A8.25 8.25 0 1 0 12 3.75Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const quickActions = [
  {
    title: "Email the Team",
    body: "Reach out directly for product information, business enquiries and collaborations.",
    href: "mailto:dhruvagritechnologies@gmail.com",
    cta: "Email the Team",
    external: false,
    bg: "#1F7A4D",
    icon: MailIcon,
  },
  {
    title: "Call the Team",
    body: "Speak directly with our team for immediate assistance.",
    href: "tel:+918830026106",
    cta: "Call Now",
    external: false,
    bg: "#17603C",
    icon: PhoneIcon,
  },
  {
    title: "WhatsApp Us",
    body: "Connect instantly for quick discussions and product-related enquiries.",
    href: "https://wa.me/918830026106",
    cta: "Chat on WhatsApp",
    external: true,
    bg: "#0C2A1C",
    icon: ChatIcon,
  },
];

export default function Contact() {
  return (
    <div className="bg-[var(--cream)] pt-24">
      <section className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-[1600px]">
          <nav aria-label="Breadcrumb" className="text-sm text-[#5a6f61]">
            <Link href="/" className="transition-colors hover:text-[var(--deep)]">Home</Link>
            <span className="mx-2 text-[#8a9a8e]">/</span>
            <span className="text-[var(--deep)]">Contact Us</span>
          </nav>
          <div className="reveal mt-8 max-w-5xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Contact Us</p>
            <h1 className="mt-5 font-heading text-[clamp(2.6rem,6.2vw,5.8rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[var(--ink)]">
              Let&apos;s Start a{" "}
              <span className="brand-gradient-text">Meaningful Conversation.</span>
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#355445]">
              Whether you&apos;re looking for product information, distribution opportunities, export enquiries or
              technical guidance, our team is ready to help. Reach out through your preferred channel and we&apos;ll
              connect you with the right team.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 md:px-10 md:py-28" id="enquiry">
        <div className="mx-auto max-w-[1184px]">
          <div className="reveal max-w-3xl">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Smart business enquiry</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Three short steps to{" "}
              <span className="brand-gradient-text">prepare your business brief.</span>
            </h2>
          </div>
          <div className="mt-12">
            <Suspense
              fallback={
                <div className="rounded-[32px] border border-[#0e3b2a]/10 bg-[var(--cream)] p-8 text-sm text-[#5a6f61]">
                  Loading enquiry form...
                </div>
              }
            >
              <BusinessEnquiry />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="bg-[#f7faf2] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1184px] gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="reveal">
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Contact information</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Get in <span className="brand-gradient-text">touch.</span>
            </h2>
            <div className="mt-10 space-y-8">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Business Enquiries</p>
                <a
                  href="mailto:dhruvagritechnologies@gmail.com"
                  className="mt-3 inline-flex text-lg text-[var(--ink)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  dhruvagritechnologies@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Customer &amp; Business Support</p>
                <a
                  href="tel:+918830026106"
                  className="mt-3 inline-flex text-lg text-[var(--ink)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  +91 88300 26106
                </a>
              </div>
            </div>
          </div>
          <div className="grid gap-5">
            <article className="reveal rounded-[28px] bg-white p-8 md:p-10">
              <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Corporate Office</p>
              <p className="mt-5 text-base leading-relaxed text-[#355445]">
                Dhruv Corporate Building, Gut No. 135, Near Vinchur Gavali Phata, Adgaon Sayyad Pimpri Road, Tal &amp; Dist. Nashik – 422003, Maharashtra, India.
              </p>
            </article>
            <article className="reveal rounded-[28px] bg-[#0f2a1d] p-8 text-white md:p-10">
              <p className="text-sm font-bold tracking-[0.16em] text-[#cfe0d5] uppercase">Manufacturing Facility</p>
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
            <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">Careers &amp; opportunities</p>
            <h2 className="mt-5 font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ink)]">
              Interested in Building a Career{" "}
              <span className="brand-gradient-text">in Agriculture?</span>
            </h2>
            <p className="mt-7 text-lg leading-relaxed text-[#355445]">
              Dhruv Agritechnologies welcomes conversations with individuals who are passionate about agriculture,
              innovation and professional growth. If you would like to explore future opportunities with our organisation,
              please share your profile and introduction directly with our team.
            </p>
          </div>
          <div className="reveal mt-10 rounded-[28px] border border-[#0e3b2a]/10 bg-[var(--cream)] p-8 md:p-10">
            <p className="text-sm font-bold tracking-[0.16em] text-[var(--mid)] uppercase">Career Enquiries</p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#355445]">
              For career-related enquiries, internship opportunities, professional collaborations or future openings,
              please contact our team directly by email.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="mailto:dhruvagritechnologies@gmail.com?subject=Career%20Enquiry%20%E2%80%94%20Dhruv%20Agritechnologies"
                className="inline-flex items-center gap-3 rounded-full bg-[var(--deep)] px-7 py-4 text-sm font-bold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                Send Your Profile <ArrowIcon />
              </a>
              <a
                href="mailto:dhruvagritechnologies@gmail.com"
                className="text-sm font-semibold text-[var(--deep)] underline decoration-[var(--mid)]/40 underline-offset-4 transition-colors hover:text-[var(--mid)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
              >
                dhruvagritechnologies@gmail.com
              </a>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[#5a6f61]">
              Please include your resume, area of interest and relevant experience in your email so our team can review your profile.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6FAF1] px-6 py-10 md:px-10">
        <div className="mx-auto max-w-[1240px]">
          <div className="reveal">
            <h2 className="font-heading text-[clamp(28px,3.4vw,42px)] font-medium leading-[1.1] tracking-[-0.02em] text-[#0C2A1C]">
              Choose how you&apos;d like to connect
            </h2>
          </div>
          <div className="reveal mt-6 overflow-hidden rounded-[20px]">
            <div className="grid grid-cols-1 min-[800px]:grid-cols-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.title}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noopener noreferrer" : undefined}
                    className="group block px-7 py-9 text-white transition-[filter] duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#B9E27A]"
                    style={{ backgroundColor: action.bg }}
                  >
                    <Icon />
                    <h3 className="mt-7 font-heading text-[22px] font-medium leading-[1.2] tracking-[-0.01em] text-white">
                      {action.title}
                    </h3>
                    <p className="mt-4 max-w-[32ch] text-[17px] leading-[1.5] text-white/88">
                      {action.body}
                    </p>
                    <span className="mt-8 inline-flex items-center text-[17px] font-semibold text-white underline decoration-white/70 underline-offset-[5px] transition-[text-decoration-color] duration-200 group-hover:decoration-white">
                      {action.cta}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
