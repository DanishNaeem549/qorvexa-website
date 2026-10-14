import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import EngagementModels from "@/components/sections/EngagementModels";
import IndustrySolutions from "@/components/sections/IndustrySolutions";
import Portfolio from "@/components/sections/Portfolio";
import Team from "@/components/sections/Team";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar />

      <main className="w-full min-w-0 overflow-x-hidden">
        <section className="w-full min-w-0">
          <Hero />
        </section>

        <section className="w-full min-w-0">
          <About />
        </section>

        <section className="w-full min-w-0">
          <Services />
        </section>

        <section className="w-full min-w-0">
          <EngagementModels />
        </section>

        <section className="w-full min-w-0">
          <IndustrySolutions />
        </section>

        <section className="w-full min-w-0">
          <Portfolio />
        </section>

        <section className="w-full min-w-0">
          <Team />
        </section>

        <section className="w-full min-w-0">
          <Pricing />
        </section>

        <section className="w-full min-w-0">
          <Testimonials />
        </section>

        <section className="w-full min-w-0">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}