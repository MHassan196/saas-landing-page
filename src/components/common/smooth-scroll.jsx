import React, { useEffect, useRef } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../lib/gsap";

// Keeps ScrollTrigger in step with Lenis' smoothed scroll position.
const ScrollTriggerSync = () => {
  useLenis(ScrollTrigger.update);
  return null;
};

/**
 * Smooth (inertia) scrolling for the whole page, driven by GSAP's ticker so
 * scroll-linked animations and Lenis share one frame loop.
 */
const SmoothScroll = ({ children }) => {
  const lenisRef = useRef(null);
  const enabled = !prefersReducedMotion();

  useEffect(() => {
    if (!enabled) return undefined;
    const update = (time) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [enabled]);

  // Fonts change text metrics, which moves every trigger point
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  if (!enabled) return children;

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1 }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;
