import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Capabilities from "@/components/Capabilities";
import Technology from "@/components/Technology";
import CaseStudies from "@/components/CaseStudies";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <Products />
      <Capabilities />
      <Technology />
      <CaseStudies />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
