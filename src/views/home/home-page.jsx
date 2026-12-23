import React, { useCallback, useRef, useState } from "react";
import SmoothScroll from "../../components/common/smooth-scroll";
import Loader, { shouldPlayIntro } from "../../components/loader/loader";
import Navbar from "../../components/header/navbar/navbar";
import Hero from "../../components/header/hero/hero-section";
import Marquee from "../../components/marquee/marquee";
import ManifestoSection from "../../components/manifesto/manifesto-section";
import StatsSection from "../../components/stats/stats-section";
import VideoDemo from "../../components/video-demo/video-demo-section";
import FeatureSection from "../../components/features/feature-section";
import HowItWorksSection from "../../components/how-it-works/how-it-works-section";
import GallerySection from "../../components/gallery/gallery-section";
import PricingSection from "../../components/pricing/pricing-section";
import FAQSection from "../../components/faq/faq-section";
import CtaSection from "../../components/cta-section/cta-section";
import Footer from "../../components/footer/footer";
import useFooterReveal from "../../hooks/use-footer-reveal";

function HomePage() {
  const [loading, setLoading] = useState(shouldPlayIntro);
  // The hero and nav play their intro once the loader starts to open
  const [ready, setReady] = useState(() => !loading);
  const contentRef = useRef(null);
  const footerRef = useRef(null);
  const footerRevealed = useFooterReveal(contentRef, footerRef);

  const handleReveal = useCallback(() => setReady(true), []);
  const handleLoaded = useCallback(() => setLoading(false), []);

  return (
    <SmoothScroll>
      {loading && <Loader onReveal={handleReveal} onDone={handleLoaded} />}
      <Navbar ready={ready} />
      {/* Content stacks above the footer; overflow-x: clip keeps the tilted
          marquee from widening the page without breaking pinning */}
      <div ref={contentRef} className="relative z-[2] overflow-x-clip bg-cream">
        <main>
          <Hero ready={ready} />
          <Marquee />
          <ManifestoSection />
          <StatsSection />
          <VideoDemo />
          <FeatureSection />
          <HowItWorksSection />
          <GallerySection />
          <PricingSection />
          <FAQSection />
          <CtaSection />
        </main>
      </div>
      <Footer ref={footerRef} contentRef={contentRef} revealed={footerRevealed} />
    </SmoothScroll>
  );
}

export default HomePage;
