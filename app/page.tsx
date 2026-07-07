import LoadingScreen from "./components/LoadingScreen";
import MouseGlow from "./components/MouseGlow";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  return (
    <>
      {/* Premium Effects */}
      <LoadingScreen />
      <MouseGlow />
      <ScrollProgress />
      <WhatsAppButton />

      {/* Website */}
      <Navbar />

      <main className="overflow-x-hidden bg-black">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}