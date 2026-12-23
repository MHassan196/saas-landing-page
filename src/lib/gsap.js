import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

// Media queries shared by every section. Animations only run under MOTION_OK,
// so visitors who ask for reduced motion get the finished layout straight away.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";
export const DESKTOP = "(min-width: 1024px)";
export const MOBILE = "(max-width: 1023px)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export const EASE_OUT = "expo.out";

export const prefersReducedMotion = () =>
  typeof window.matchMedia === "function" && window.matchMedia(REDUCED).matches;

export { gsap, ScrollTrigger, Flip, useGSAP };

/** Masked words (see SplitWords) rise into place when their heading scrolls in. */
export const riseWords = (words, trigger) =>
  gsap.from(words, {
    yPercent: 110,
    rotate: 4,
    duration: 1.1,
    stagger: 0.06,
    ease: EASE_OUT,
    scrollTrigger: { trigger, start: "top 85%" },
  });
