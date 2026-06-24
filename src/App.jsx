import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import SpeedSimulator from "./components/SpeedSimulator";
import CoverageChecker from "./components/CoverageChecker";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import BottomCTA from "./components/BottomCTA";
import Footer from "./components/Footer";

export default function GrahaNetworkLanding() {
  return (
    <div className="min-h-screen bg-brand-navy-mid font-sans text-brand-text antialiased">
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <Features />
        <Pricing />
        <SpeedSimulator />
        <CoverageChecker />
        <Testimonials />
        <FAQ />
        <BottomCTA />
      </main>

      <Footer />
    </div>
  );
}
