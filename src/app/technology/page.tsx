import type { Metadata } from "next";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import Technology from "@/components/Technology";

export const metadata: Metadata = {
  title: "Technology | Dhruv AgriTech",
  description:
    "Explore Dhruv Agritechnologies product technology, crop nutrition research capabilities, CBP technology and chelated micronutrient formulations.",
};

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <ScrollProgress />
      <Navbar />
      <Technology />
      <Cta />
      <Footer />
      <Reveal />
    </main>
  );
}
