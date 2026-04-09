import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Products from "@/components/Products";
import { StatsBar, CTABanner, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <StatsBar />
      <Categories />
      <Products />
      <CTABanner />
      <Footer />
    </main>
  );
}
