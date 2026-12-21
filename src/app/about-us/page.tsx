import type { Metadata } from "next";
import AboutUs from "@/components/AboutUs";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "About Us | Dhruv AgriTech",
  description:
    "Learn about Dhruv Agritechnologies, our leadership, journey, and commitment to research-driven crop nutrition solutions.",
};

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <ScrollProgress />
      <Navbar />
      <AboutUs />
      <Cta />
      <Footer />
      <Reveal />
    </main>
  );
}
