import type { Metadata } from "next";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import GlobalPresence from "@/components/GlobalPresence";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Global Presence | Dhruv AgriTech",
  description:
    "Read about Dhruv Agritechnologies domestic network, overseas partner visits, international industry activities and B2B opportunities.",
};

export default function GlobalPresencePage() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <ScrollProgress />
      <Navbar />
      <GlobalPresence />
      <Cta />
      <Footer />
      <Reveal />
    </main>
  );
}
