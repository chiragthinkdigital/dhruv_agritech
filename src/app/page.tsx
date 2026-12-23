import About from "@/components/About";
import Advantage from "@/components/Advantage";
import Certifications from "@/components/Certifications";
import Cta from "@/components/Cta";
import ExpandingPanel from "@/components/ExpandingPanel";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import ProductCategories from "@/components/ProductCategories";
import Recognition from "@/components/Recognition";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import Stats from "@/components/Stats";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--cream)]">
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Stats />
      <Marquee />
      <WhyUs />
      <ExpandingPanel />
      <Recognition />
      <About />
      <ProductCategories />
      <Advantage />
      <Certifications />
      <Cta />
      <Footer />
      <Reveal />
    </main>
  );
}
