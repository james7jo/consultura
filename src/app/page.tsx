import Scene3D from "@/components/Scene3D";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import SocialBar from "@/components/SocialBar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Scene3D />
      <Hero />
      <Services />
      <SocialBar />
      <Footer />
    </main>
  );
}