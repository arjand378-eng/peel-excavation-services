import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Stats from "@/components/sections/Stats";
import Projects from "@/components/sections/Projects";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden w-full max-w-full bg-[#0f0f0d]">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Stats />
      <Projects />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
