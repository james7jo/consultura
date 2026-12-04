import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Methodology from "@/components/Methodology";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SocialBar from "@/components/SocialBar";
import LandingPortal from "@/components/LandingPortal";

export default function HomePage() {
  return (
    <main className="relative min-h-screen text-slate-100">
      <LandingPortal>
        <Navbar />
        <Hero />
        <Services />
        <Methodology />
        <ContactSection />
        <Footer />
        <SocialBar />
      </LandingPortal>
    </main>
  );
}
