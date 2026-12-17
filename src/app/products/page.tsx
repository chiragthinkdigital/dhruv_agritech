import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/ProductHero";

export const metadata: Metadata = {
  title: "Products | Dhruv AgriTech",
  description:
    "Explore Dhruv AgriTech crop nutrition and protection products.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#087a45]">
      <Navbar />
      <div className="pt-24">
        <ProductHero />
      </div>
    </main>
  );
}
