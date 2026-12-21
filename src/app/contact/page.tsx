import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Contact | Dhruv AgriTech",
  description:
    "Contact Dhruv Agritechnologies in Nashik, Maharashtra, or prepare a business enquiry for product information, distribution and export opportunities.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <ScrollProgress />
      <Navbar />
      <Contact />
      <Footer />
      <Reveal />
    </main>
  );
}
