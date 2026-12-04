import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Methodology from "@/components/Methodology";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SocialBar from "@/components/SocialBar";

export default function HomePage() {
  return (
    <main className="relative min-h-screen text-slate-100">
      {/* Fondo de video persistente en toda la página */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <video
          src="/fondo-vz.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105 opacity-75"
        />
        <div className="absolute inset-0 bg-[#060913]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060913]/65 via-transparent to-[#060913]/75" />
      </div>

      <Navbar />
      <Hero />
      <Services />
      <Methodology />
      <ContactSection />
      <Footer />
      <SocialBar />
    </main>
  );
}
