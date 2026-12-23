const certificates = [
  {
    title: "Certificate of Incorporation",
    href: "/certificates/DAPL%20CERTIFICATE%20OF%20INCORPORATION.pdf",
    note: "Full document",
  },
  {
    title: "Importer Exporter Code",
    href: "/certificates/DAPL%20IEC%20CERTIFICATE.pdf",
    note: "Full document",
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
  {
    title: "Udyam Registration Certificate",
    href: "/certificates/Udyam%20Registration%20Certificate.pdf",
    note: "Full document",
  },
  {
    title: "GST Certificate",
    href: "/certificates/11%29%20GST%20Certificate.pdf",
    note: "Full document",
  },
];

export default function Certifications() {
  return (
    <section className="bg-[#F6FAF1]">
      <style>{css}</style>
      <div className="cert-wrap">
        <h2 className="cert-heading reveal">Our licences and certifications</h2>

        <div className="cert-grid">
          {certificates.map((cert) => (
            <a
              key={cert.title}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-folder reveal"
            >
              <div className="cert-folder-body">
                <div className="cert-folder-content">
                  <h3 className="cert-folder-title">{cert.title}</h3>
                  <p className="cert-folder-note">{cert.note}</p>
                </div>
                <span className="cert-folder-link">View document</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
.cert-wrap{max-width:1600px;margin:0 auto;padding:40px 24px}
.cert-heading{margin:0 0 22px;font-family:var(--font-lexend),Arial,Helvetica,sans-serif;font-size:clamp(28px,3.4vw,42px);font-weight:500;line-height:1.15;letter-spacing:-0.02em;color:#0C2A1C}
.cert-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:24px;align-items:stretch}
.cert-folder{display:flex;flex-direction:column;position:relative;padding-top:18px;color:inherit;text-decoration:none;min-width:0;transition:transform 200ms ease}
.cert-folder::before{content:"";position:absolute;top:0;left:0;width:45%;height:18px;background:#0C2A1C;border-radius:10px 10px 0 0}
.cert-folder-body{background:#0C2A1C;border-radius:0 14px 14px 14px;padding:24px 18px;min-height:200px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:24px}
.cert-folder-title{margin:0;font-family:var(--font-lexend),Arial,Helvetica,sans-serif;font-size:19px;font-weight:500;line-height:1.3;color:#FFFFFF}
.cert-folder-note{margin:8px 0 0;font-family:var(--font-source-sans-3),Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#C5D9CC}
.cert-folder-link{display:inline-block;font-family:var(--font-source-sans-3),Arial,Helvetica,sans-serif;font-size:15px;font-weight:600;line-height:1.4;color:#B9E27A;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.cert-folder:hover{transform:translateY(-4px)}
.cert-folder:focus-visible{outline:2px solid #72B52C;outline-offset:4px;border-radius:10px}
@media (max-width:1400px){
.cert-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media (max-width:900px){
.cert-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:560px){
.cert-grid{grid-template-columns:1fr}
.cert-folder-body{min-height:0}
}
@media (prefers-reduced-motion:reduce){
.cert-folder{transition:none}
.cert-folder:hover{transform:none}
}
`;
