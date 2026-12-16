const certificates = [
  {
    title: "Certificate of Incorporation",
    href: "/certificates/DAPL%20CERTIFICATE%20OF%20INCORPORATION.pdf",
  },
  {
    title: "Importer Exporter Code",
    href: "/certificates/DAPL%20IEC%20CERTIFICATE.pdf",
  },
  {
    title: "Fertilizer Sale Licence",
    href: "/certificates/DAPL%20SALE%20LICENCE%2026.05.2026.pdf",
    note: "First two pages (extract)",
  },
  {
    title: "Insecticide Manufacturing Licence",
    href: "/certificates/DAPL%20INSECTICIDE%20LICENCE.pdf",
    note: "First two pages (extract)",
  },
  {
    title: "Biostimulants Licence",
    href: "/certificates/DAPL%20BIOSTIMULANT%20AMENDED%20LICENCE%2030.09.2026.pdf",
    note: "First two pages (extract)",
  },
];

export default function Certifications() {
  return (
    <section className="bg-[var(--cream)] px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="reveal max-w-3xl">
          <p className="text-sm font-bold tracking-[0.2em] text-[var(--mid)] uppercase">
            Trust & Compliance
          </p>
          <h2 className="mt-5 font-heading text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ink)]">
            Our licences and{" "}
            <span className="brand-gradient-text">certifications</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {certificates.map((cert) => (
            <a
              key={cert.title}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group flex min-h-[180px] flex-col justify-between rounded-[32px] bg-white p-7 shadow-[0_20px_50px_rgba(14,59,42,0.08)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--mint)] text-[var(--deep)]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
                    <path d="M7 3h7l5 5v13H7z" />
                    <path d="M14 3v5h5M9 13h6M9 17h6" />
                  </svg>
                </div>
                <h3 className="mt-6 font-heading text-xl font-medium leading-snug tracking-[-0.01em] text-[var(--ink)]">
                  {cert.title}
                </h3>
                {cert.note ? (
                  <p className="mt-3 text-sm leading-relaxed text-[#355445]">{cert.note}</p>
                ) : null}
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold tracking-[0.08em] text-[var(--mid)] uppercase">
                View document <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
