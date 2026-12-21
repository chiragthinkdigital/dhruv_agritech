import type { Metadata } from "next";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import ManufacturingResearch from "@/components/ManufacturingResearch";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Manufacturing & R&D | Dhruv AgriTech",
  description:
    "Discover Dhruv Agritechnologies Nashik manufacturing unit, production capabilities, laboratory facilities and research approach.",
};

export default function ManufacturingResearchPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <ScrollProgress />
      <Navbar />
      <ManufacturingResearch />
      <Cta />
      <Footer />
      <Reveal />
    </main>
  );
}
