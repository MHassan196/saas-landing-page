import React from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "../../components/header/navbar/navbar";
import Hero from "../../components/header/hero/hero-section";
import Stats from "../../components/stats/stats-section";
import VideoDemo from "../../components/video-demo/video-demo-section";
import FeatureSection from "../../components/features/feature-section";
import GallerySection from "../../components/gallery/gallery-section";
import PricingSection from "../../components/pricing/pricing-section";
import FAQSection from "../../components/faq/faq-section";
import CtaSection from "../../components/cta-section/cta-section";
import Footer from "../../components/footer/footer";
import ScrollProgress from "../../components/common/scroll-progress";

function HomePage() {
  return (
    // Respect the visitor's "reduce motion" OS setting across every animation.
    <MotionConfig reducedMotion="user">
      {/* overflow-x: clip hides decorative overflow without breaking sticky */}
      <div className="relative overflow-x-clip">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <VideoDemo />
          <FeatureSection />
          <GallerySection />
          <PricingSection />
          <FAQSection />
          <CtaSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default HomePage;
