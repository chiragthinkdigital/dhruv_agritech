import type { Metadata } from "next";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsNew from "@/components/WhatsNew";

export const metadata: Metadata = {
  title: "Dhruv News | Dhruv AgriTech",
  description:
    "Company news, industry engagements, international collaborations and farmer stories from Dhruv Agritechnologies.",
};

export default function WhatsNewPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <ScrollProgress />
      <Navbar />
      <WhatsNew />
      <Cta />
      <Footer />
      <Reveal />
    </main>
  );
}
