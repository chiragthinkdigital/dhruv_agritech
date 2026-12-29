"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Dhruv News", href: "/whats-new" },
  { label: "Global Presence", href: "/global-presence" },
  { label: "Technology", href: "/technology" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => pathname !== "/");

  useEffect(() => {
    if (pathname !== "/") return;
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 60);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const isSolid = pathname !== "/" || scrolled;

  const linkClass = `whitespace-nowrap text-[13px] font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#72B52C] ${
    isSolid
      ? "text-[var(--ink)]/80 hover:text-[var(--ink)]"
      : "text-white/90 hover:text-white"
  }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        isSolid
          ? "bg-white/85 shadow-[0_1px_0_rgba(14,59,42,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-24 w-full max-w-[1600px] items-center justify-between gap-x-8 px-6 md:px-10 lg:justify-center lg:gap-x-24 xl:gap-x-40">
        <Link href="/" className="shrink-0" aria-label="Dhruv AgriTech home">
          <Image
            src="/images/logo.webp"
            alt="Dhruv AgriTech"
            width={220}
            height={64}
            priority
            className="h-11 w-auto md:h-[52px] xl:h-16"
          />
        </Link>

        <div className="hidden items-center gap-x-6 lg:flex xl:gap-x-9">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-px w-6 transition-transform ${isSolid || open ? "bg-[var(--ink)]" : "bg-white"} ${open ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 transition-opacity ${isSolid || open ? "bg-[var(--ink)]" : "bg-white"} ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`h-px w-6 transition-transform ${isSolid || open ? "bg-[var(--ink)]" : "bg-white"} ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div
          className={`border-t px-6 py-6 backdrop-blur-md lg:hidden ${
            isSolid
              ? "border-[#0e3b2a]/10 bg-white/95"
              : "border-white/15 bg-[#132a18]/85"
          }`}
        >
          <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
