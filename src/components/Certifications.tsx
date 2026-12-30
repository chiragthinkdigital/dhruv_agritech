type IconName = "sack" | "bug" | "sprout" | "building" | "award" | "receipt" | "globe";

type Certificate = {
  title: string;
  href: string;
  note: string;
  icon: IconName;
};

const certificates: Certificate[] = [
  {
    title: "Fertilizer Sale Licence",
    href: "/certificates/DAPL%20SALE%20LICENCE%2026.05.2026.pdf",
    note: "First two pages (extract)",
    icon: "sack",
  },
  {
    title: "Insecticide Manufacturing Licence",
    href: "/certificates/DAPL%20INSECTICIDE%20LICENCE.pdf",
    note: "First two pages (extract)",
    icon: "bug",
  },
  {
    title: "Biostimulants Licence",
    href: "/certificates/DAPL%20BIOSTIMULANT%20AMENDED%20LICENCE%2030.09.2026.pdf",
    note: "First two pages (extract)",
    icon: "sprout",
  },
  {
    title: "Certificate of Incorporation",
    href: "/certificates/DAPL%20CERTIFICATE%20OF%20INCORPORATION.pdf",
    note: "Full document",
    icon: "building",
  },
  {
    title: "Udyam Registration Certificate",
    href: "/certificates/Udyam%20Registration%20Certificate.pdf",
    note: "Full document",
    icon: "award",
  },
  {
    title: "GST Certificate",
    href: "/certificates/11%29%20GST%20Certificate.pdf",
    note: "Full document",
    icon: "receipt",
  },
  {
    title: "Importer Exporter Code",
    href: "/certificates/DAPL%20IEC%20CERTIFICATE.pdf",
    note: "Full document",
    icon: "globe",
  },
];

function CrestIcon({ name }: { name: IconName }) {
  const common = {
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  let body;
  switch (name) {
    case "sack":
      body = (
        <>
          <path d="M7 11c-1.2 2-1.5 6-1 9h12c.5-3 .2-7-1-9-1.2-1-3-1.4-5-1.4S8.2 10 7 11Z" />
          <path d="M9.5 9.6 8.5 7.5h7l-1 2.1" />
          <path d="M12 7.5V3.5" />
          <path d="M12 5.5C9.5 5.5 8.3 4 9 2.5c2 .3 3 1.7 3 3Z" />
          <path d="M12 6c2.5 0 3.7-1.5 3-3-2 .3-3 1.7-3 3Z" />
        </>
      );
      break;
    case "bug":
      body = (
        <>
          <path d="M12 7a4 4 0 0 1 4 4v4a4 4 0 0 1-8 0v-4a4 4 0 0 1 4-4Z" />
          <path d="M12 7V4M9.5 4.5 8 3M14.5 4.5 16 3" />
          <path d="M8 10H5M8 13H4.5M16 10h3M16 13h3.5" />
          <path d="M9 19l-2 2M15 19l2 2" />
        </>
      );
      break;
    case "sprout":
      body = (
        <>
          <path d="M12 21v-9" />
          <path d="M12 12C7.5 12 5 9.5 5 5c4.5 0 7 2.5 7 7Z" />
          <path d="M12 15c4.5 0 7-2.5 7-7-4.5 0-7 2.5-7 7Z" />
        </>
      );
      break;
    case "building":
      body = (
        <>
          <path d="M4 21V6l8-3 8 3v15" />
          <path d="M2 21h20" />
          <path d="M9 21v-5h6v5" />
          <path d="M8 9h1.5M14.5 9H16M8 12.5h1.5M14.5 12.5H16" />
        </>
      );
      break;
    case "award":
      body = (
        <>
          <circle cx="12" cy="9" r="5" />
          <path d="M9 13.5 8 21l4-2 4 2-1-7.5" />
          <path d="m12 6.8.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.8-1.6.8.3-1.8-1.3-1.2 1.8-.3.8-1.6Z" />
        </>
      );
      break;
    case "receipt":
      body = (
        <>
          <path d="M5 3h14v18l-2.5-1.6L14 21l-2-1.6L10 21l-2.5-1.6L5 21V3Z" />
          <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" />
        </>
      );
      break;
    case "globe":
      body = (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c2.8 2.8 4.2 5.7 4.2 9s-1.4 6.2-4.2 9c-2.8-2.8-4.2-5.7-4.2-9S9.2 5.8 12 3Z" />
        </>
      );
      break;
  }

  return (
    <svg width="48" height="48" viewBox="0 0 24 24" {...common}>
      {body}
    </svg>
  );
}

export default function Certifications() {
  return (
    <section className="certs" aria-label="Our licences and certifications">
      <style>{css}</style>
      <div className="certs-wrap">
        <h2 className="certs-heading reveal">Our licences and certifications</h2>

        <div className="certs-grid">
          {certificates.map((cert) => (
            <a
              key={cert.title}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="certs-item reveal"
            >
              <div className="certs-arch" aria-hidden="true">
                <CrestIcon name={cert.icon} />
              </div>
              <span className="certs-name">{cert.title}</span>
              <span className="certs-note">{cert.note}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
.certs{background:#f7faf2;font-family:var(--font-nunito),"Nunito",Arial,Helvetica,sans-serif}
.certs-wrap{max-width:1320px;margin:0 auto;padding:64px 24px 72px;box-sizing:border-box}
.certs-heading{margin:0 0 44px;text-align:left;font-size:clamp(28px,3.4vw,44px);font-weight:700;line-height:1.15;letter-spacing:-0.02em;color:#0e2a1b}
.certs-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:20px;align-items:start}
.certs-item{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:10px 6px;border-radius:12px;color:inherit;text-decoration:none}
.certs-arch{display:flex;align-items:center;justify-content:center;width:108px;height:136px;flex:none;border-radius:54px 54px 14px 14px;background:linear-gradient(160deg,#8cc63f,#1f7a4d 55%,#0f3d27);transition:transform .2s ease}
.certs-name{font-size:16px;font-weight:700;line-height:1.3;color:#0e2a1b}
.certs-note{font-size:13px;font-weight:400;line-height:1.4;color:#6b8070}
.certs-item:hover .certs-arch,.certs-item:focus-visible .certs-arch{transform:translateY(-2px)}
.certs-item:hover .certs-name,.certs-item:focus-visible .certs-name{text-decoration:underline;text-underline-offset:4px}
.certs-item:focus-visible{outline:3px solid #2f6b35;outline-offset:4px}
@media (max-width:1100px){
.certs-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px 16px}
}
@media (max-width:640px){
.certs-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}
.certs-wrap{padding:48px 18px 56px}
}
@media (prefers-reduced-motion:reduce){
.certs-arch{transition:none}
}
`;
