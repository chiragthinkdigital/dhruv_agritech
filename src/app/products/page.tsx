import type { Metadata } from "next";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductCatalogue from "@/components/ProductCatalogue";
import ProductHero from "@/components/ProductHero";

export const metadata: Metadata = {
  title: "Products | Dhruv AgriTech",
  description:
    "Explore Dhruv AgriTech crop nutrition and protection products.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <Navbar />
      <div className="pt-24">
        <ProductHero />
      </div>
      <Suspense
        fallback={
          <div className="bg-[var(--cream)] px-6 py-24 text-sm text-[#355445] md:px-10">
            Loading product catalogue...
          </div>
        }
      >
        <ProductCatalogue />
      </Suspense>
      <Footer />
    </main>
  );
}
