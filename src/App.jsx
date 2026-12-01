import { useEffect } from "react";
import AOS from "aos";
import Lenis from "lenis";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PromiseStats from "./components/PromiseStats";
import TrustStrip from "./components/TrustStrip";
import Problem from "./components/Problem";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import ForEmployers from "./components/ForEmployers";
import Mission from "./components/Mission";
import Waitlist from "./components/Waitlist";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 40,
    });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    lenis.on("scroll", AOS.refresh);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative">
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <PromiseStats />
        <TrustStrip />
        <Problem />
        <Features />
        <HowItWorks />
        <ForEmployers />
        <Mission />
        <Waitlist />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
