import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Stats from "@/components/sections/Stats";
import Team from "@/components/sections/Team";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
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
          <Portfolio />
        </section>

        <section className="w-full min-w-0">
          <Stats />
        </section>

        <section className="w-full min-w-0">
          <Team />
        </section>

        <section className="w-full min-w-0">
          <Pricing />
        </section>

        <section className="w-full min-w-0">
          <FAQ />
        </section>

        <section className="w-full min-w-0">
          <Testimonials />
        </section>

        <section className="w-full min-w-0">
          <Blog />
        </section>

        <section className="w-full min-w-0">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}