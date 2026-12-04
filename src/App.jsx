import { useEffect } from "react";
import { initSmoothScroll } from "./lib/smoothScroll";

import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Pillars from "./components/Pillars";
import Showcase from "./components/Showcase";
import Employer from "./components/Employer";
import Mission from "./components/Mission";
import FeedProof from "./components/FeedProof";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    const destroy = initSmoothScroll();
    return destroy;
  }, []);

  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Pillars />
        <Showcase />
        <Employer />
        <Mission />
        <FeedProof />
        <FinalCta />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
