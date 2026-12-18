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
  },
  { label: "Product catalogue", href: "/products" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/p/Dhruv-Agritechnologies-Pvt-Ltd-100064378770079/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/dhruvagritechlogies/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7Zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3Zm11 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/918830026106",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M12.04 2A9.9 9.9 0 0 0 3.5 16.9L2 22l5.23-1.37A9.92 9.92 0 1 0 12.04 2Zm0 1.8a8.12 8.12 0 0 1 6.96 12.34 8.1 8.1 0 0 1-11.2 2.5l-.4-.24-3.1.81.83-3.02-.26-.42A8.12 8.12 0 0 1 12.04 3.8Zm-3.43 3.86c-.22 0-.58.08-.88.41-.3.33-1.16 1.13-1.16 2.76 0 1.63 1.19 3.2 1.36 3.42.16.22 2.3 3.68 5.68 5.01 2.8 1.1 3.37.88 3.98.83.6-.06 1.95-.8 2.23-1.57.27-.77.27-1.43.19-1.57-.08-.14-.3-.22-.63-.39-.33-.16-1.95-.96-2.25-1.07-.3-.11-.52-.16-.74.17-.22.33-.85 1.07-1.05 1.29-.19.22-.38.25-.71.08-.33-.16-1.39-.51-2.65-1.63-.98-.87-1.64-1.95-1.84-2.28-.19-.33-.02-.5.15-.67.15-.15.33-.38.49-.58.17-.19.22-.33.33-.55.11-.22.06-.41-.03-.58-.08-.16-.74-1.79-1.02-2.45-.27-.65-.54-.56-.75-.56Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/dhruv-agritechnologies/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.38a1.56 1.56 0 0 0 0 3.12ZM5.6 9.75h2.68V18.5H5.6V9.75Zm4.36 0h2.57v1.2h.04c.36-.68 1.23-1.4 2.54-1.4 2.72 0 3.22 1.79 3.22 4.12v4.83h-2.68v-4.28c0-1.02-.02-2.33-1.42-2.33-1.43 0-1.65 1.11-1.65 2.26v4.35H9.96V9.75Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@dhruv.agritech?si=u_T0pRVvI5vKlD8S",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M23 12.3c0-2.3-.2-3.9-.5-5.1a2.9 2.9 0 0 0-2-2c-1.2-.3-3.4-.5-8.5-.5s-7.3.2-8.5.5a2.9 2.9 0 0 0-2 2C1.2 8.4 1 10 1 12.3c0 2.3.2 3.9.5 5.1.2 1 .9 1.7 2 2 1.2.3 3.4.5 8.5.5s7.3-.2 8.5-.5c1-.3 1.8-1 2-2 .3-1.2.5-2.8.5-5.1ZM9.7 15.5v-6.4l6.2 3.2-6.2 3.2Z" />
      </svg>
    ),
  },
];

function LinkList({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-sm font-bold tracking-[0.16em] text-[var(--ink)] uppercase">
        {title}
      </p>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-base text-[#355445] transition-colors hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer id="contact-details" className="relative overflow-hidden bg-white px-6 pt-20 pb-16 md:px-10 md:pt-28 md:pb-24">
      <div className="absolute inset-x-0 bottom-0 top-1/2">
        <Image
          src="/images/footerbg.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#ffffff_40%,rgba(255,255,255,0.94)_48%,rgba(255,255,255,0.62)_56%,rgba(255,255,255,0.28)_68%,rgba(255,255,255,0.14)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 z-[1] h-40 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.78)_28%,rgba(255,255,255,0.3)_58%,rgba(255,255,255,0)_80%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[52%] z-[1] h-56 -translate-y-1/2 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.55)_35%,rgba(255,255,255,0.72)_50%,rgba(255,255,255,0.35)_65%,rgba(255,255,255,0)_100%)] blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-[1600px]">
        <div className="grid gap-12 border-t border-[#0e3b2a]/12 pt-10 lg:grid-cols-[1.1fr_1fr_1fr_0.8fr_0.8fr]">
          <div>
            <Image
              src="/images/logo.webp"
              alt="Dhruv Agritechnologies Pvt. Ltd."
              width={220}
              height={64}
              className="h-12 w-auto"
            />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-[#355445]">
              An Indian crop nutrition manufacturer and a partner to agriculture
              worldwide.
            </p>
            <div className="mt-8 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[var(--deep)] shadow-[0_10px_24px_rgba(14,59,42,0.08)] backdrop-blur-sm transition-colors hover:bg-[var(--deep)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-[var(--ink)] uppercase">
              Corporate Office
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#355445]">
              Dhruv Corporate Building, Gut No. 135, Near Vinchur Gavali Phata,
              Adgaon Sayyad Pimpri Road, Tal &amp; Dist. Nashik – 422003,
              Maharashtra, India.
            </p>
            <p className="mt-8 text-sm font-bold tracking-[0.16em] text-[var(--ink)] uppercase">
              Manufacturing Unit
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#355445]">
              Gut No. 466/A/3/12, MIDC Shinde, Naygaon Road, Nashik – 422102,
              Maharashtra, India.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-[var(--ink)] uppercase">
              Contact
            </p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#355445]">
              <p>
                <span className="block text-sm font-semibold text-[var(--ink)]">Phone</span>
                <a href="tel:+918830026106" className="transition-colors hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]">
                  +91 88300 26106
                </a>
              </p>
              <p>
                <span className="block text-sm font-semibold text-[var(--ink)]">Email</span>
                <a href="mailto:dhruvagritechnologies@gmail.com" className="break-words transition-colors hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mid)]">
                  dhruvagritechnologies@gmail.com
                </a>
              </p>
            </div>
          </div>

          <LinkList title="Company" links={companyLinks} />
          <div className="space-y-10">
            <LinkList title="Explore" links={exploreLinks} />
            <LinkList title="Useful Resources" links={resourceLinks} />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#0e3b2a]/10 pt-6 text-sm text-[#355445] md:flex-row md:items-center md:justify-between">
          <p>© 2026 Dhruv Agritechnologies Pvt. Ltd. All rights reserved.</p>
          <p>Across borders, across seasons, growing better.</p>
        </div>
      </div>
    </footer>
  );
}
