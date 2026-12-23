import Image from "next/image";
import Link from "next/link";

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Manufacturing & R&D", href: "/about-us/manufacturing-and-research" },
  { label: "Global Presence", href: "/global-presence" },
  { label: "Dhruv News", href: "/whats-new" },
];

const exploreLinks = [
  { label: "Products & Services", href: "/products" },
  { label: "Technology", href: "/technology" },
  { label: "Contact", href: "/contact" },
];

const resourceLinks = [
  {
    label: "Company profile",
    href: "/documents/dhruv-agritechnologies-company-brochure.pdf",
    external: true,
  },
  { label: "Product catalogue", href: "/products" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/p/Dhruv-Agritechnologies-Pvt-Ltd-100064378770079/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 8h3V4h-3c-2.5 0-4 1.7-4 4v2H7v4h3v7h4v-7h3l.5-4H14V8z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/dhruvagritechlogies/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <path d="M16.8 7.2h.01" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/918830026106",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
        <path d="M9 9q0 5 6 6l1-1.5-2-1-1 .8q-1.5-.8-2.3-2.3l.8-1-1-2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/dhruv-agritechnologies/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 10v9M6 6h.01M11 19v-9M11 14q0-4 3.5-4t3.5 4v5" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@dhruv.agritech?si=u_T0pRVvI5vKlD8S",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="6" width="18" height="12" rx="4" />
        <path d="M10 9.5l5 2.5-5 2.5z" />
      </svg>
    ),
  },
];

function Wheat() {
  return (
    <svg viewBox="0 0 120 420" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" aria-hidden="true">
      <path d="M58 420Q66 300 60 190M62 420Q70 300 62 190" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const y = 190 - i * 22;
        return (
          <g key={i}>
            <path d={`M60 ${y}C34 ${y - 4} 32 ${y - 26} 40 ${y - 38}C54 ${y - 30} 62 ${y - 18} 60 ${y}ZM60 ${y}Q46 ${y - 16} 40 ${y - 38}L26 ${y - 72}`} />
            <path d={`M61 ${y - 9}C87 ${y - 13} 89 ${y - 35} 81 ${y - 47}C67 ${y - 39} 59 ${y - 27} 61 ${y - 9}ZM61 ${y - 9}Q75 ${y - 25} 81 ${y - 47}L95 ${y - 81}`} />
          </g>
        );
      })}
      <path d="M61 340Q30 250 4 268Q34 262 61 372M61 340Q34 268 4 268" />
      <path d="M62 300Q84 190 118 214Q88 204 63 332M62 300Q84 214 118 214" />
    </svg>
  );
}

function FooterLinks({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.label}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="ft" id="contact-details">
      <style>{css}</style>
      <div className="ft-art" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Wheat key={i} />
        ))}
      </div>
      <div className="ft-wrap">
        <div className="ft-top">
          <h2>
            Across borders, across seasons,
            <br />
            growing better.
          </h2>
          <div className="ft-social">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="ft-grid">
          <div className="ft-brand">
            <div className="ft-logo-panel">
              <Image
                src="/images/logo.webp"
                alt="Dhruv Agritechnologies Pvt. Ltd."
                width={160}
                height={48}
                className="ft-logo"
              />
            </div>
            <p>
              An Indian crop nutrition manufacturer and a partner to agriculture
              worldwide.
            </p>
          </div>

          <FooterLinks title="Company" items={companyLinks} />

          <FooterLinks title="Explore" items={[...exploreLinks, ...resourceLinks]} />

          <div className="ft-contact">
            <h3>Contact us</h3>
            <p>
              <a href="tel:+918830026106">+91 88300 26106</a>
              <br />
              <a href="mailto:dhruvagritechnologies@gmail.com">
                dhruvagritechnologies@gmail.com
              </a>
            </p>
            <p>
              <b>Corporate office</b>
              <br />
              Dhruv Corporate Building, Gut No. 135, Near Vinchur Gavali Phata,
              Adgaon Sayyad Pimpri Road, Tal &amp; Dist. Nashik – 422003,
              Maharashtra, India.
            </p>
            <p>
              <b>Manufacturing unit</b>
              <br />
              Gut No. 466/A/3/12, MIDC Shinde, Naygaon Road, Nashik – 422102,
              Maharashtra, India.
            </p>
          </div>
        </div>

        <div className="ft-bar">
          © 2026 Dhruv Agritechnologies Pvt. Ltd. All rights reserved. Designed by{" "}
          <a href="https://thinkdigitalindia.in/" target="_blank" rel="noopener noreferrer">
            Think Digital
          </a>
        </div>
      </div>
    </footer>
  );
}

const css = `
.ft{position:relative;overflow:hidden;background:#123404;color:#fff;font-size:16px;line-height:1.7}
.ft *,.ft *::before,.ft *::after{box-sizing:border-box}
.ft h2,.ft h3,.ft p,.ft ul,.ft li{margin:0;padding:0}
.ft a{color:inherit;text-decoration:none;overflow-wrap:anywhere;word-break:break-word}
.ft a:hover{color:#8fd46a}
.ft a:focus-visible{outline:2px solid #fff;outline-offset:3px}
.ft-art{position:absolute;inset:0;display:flex;justify-content:space-between;align-items:flex-end;color:#fff;opacity:.11;pointer-events:none}
.ft-art svg{width:13%;height:100%;flex:0 0 auto}
.ft-art svg:nth-child(odd){transform:rotate(7deg)}
.ft-art svg:nth-child(even){height:84%;transform:scaleX(-1) rotate(5deg)}
.ft-wrap{position:relative;z-index:1;max-width:1600px;margin:0 auto;padding:0 clamp(20px,6vw,120px)}
.ft-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:28px;padding:72px 0 48px;border-bottom:1px solid rgba(255,255,255,0.5)}
.ft h2{font-size:clamp(30px,4.4vw,66px);font-weight:500;line-height:1.2;letter-spacing:-.01em;max-width:980px}
.ft-social{display:flex;flex-wrap:wrap;gap:12px}
.ft .ft-social a{display:grid;place-items:center;width:52px;height:52px;border-radius:5px;background:#2f9e06;color:#fff;flex:0 0 auto;transition:background-color .2s ease,color .2s ease}
.ft .ft-social a:hover{background:#3fb514;color:#fff}
.ft-social svg{width:26px;height:26px;display:block}
.ft-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.5fr;gap:40px;padding:40px 0}
.ft-logo-panel{display:inline-flex;align-items:center;justify-content:center;background:#fff;padding:10px 14px;border-radius:6px;margin-bottom:24px;max-width:100%}
.ft-logo{display:block;width:160px;max-width:100%;height:auto}
.ft-brand p{max-width:320px}
.ft h3{font-size:24px;font-weight:600;margin-bottom:14px;line-height:1.25}
.ft ul{list-style:none}
.ft li{padding:4px 0}
.ft-contact p{margin-bottom:16px}
.ft-contact p:last-child{margin-bottom:0}
.ft-contact b{font-weight:600;color:#fff}
.ft-bar{border-top:1px solid rgba(255,255,255,0.2);padding:22px 0;text-align:center;font-size:14px;line-height:1.7}
@media(max-width:1024px){
.ft-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:640px){
.ft-art{opacity:.08}
.ft-art svg{width:34%}
.ft-art svg:nth-child(n+4){display:none}
.ft-top{padding:44px 0 32px}
.ft h2 br{display:none}
.ft-grid{grid-template-columns:1fr;gap:28px 20px}
.ft-brand,.ft-contact{grid-column:auto}
.ft h3{font-size:20px}
}
`;
