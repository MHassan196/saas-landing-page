import React, { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { useTranslation } from "react-i18next";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/gsap";
import { sessionStorageKeys } from "../../constants/storage-keys";

/** The intro plays once per browser session, and never for reduced motion. */
export const shouldPlayIntro = () =>
  !prefersReducedMotion() && !sessionStorage.getItem(sessionStorageKeys.introSeen);

/**
 * Full-screen intro: a counter climbs to 100, then the screen splits open.
 * `onReveal` fires as the halves start to part, `onDone` once they are gone.
 */
const Loader = ({ onReveal, onDone }) => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const countRef = useRef(null);
  const lenis = useLenis();

  // Hold the page still until the intro finishes
  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  useGSAP(
    () => {
      const counter = { value: 0 };
      gsap
        .timeline({
          onComplete: () => {
            sessionStorage.setItem(sessionStorageKeys.introSeen, "1");
            onDone();
          },
        })
        .to(counter, {
          value: 100,
          duration: 1.4,
          ease: "power2.inOut",
          onUpdate: () => {
            countRef.current.textContent = Math.round(counter.value);
          },
        })
        .to(".loader-bar", { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0)
        .to(".loader-inner", { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" })
        .to(".loader-top", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=0.1")
        .to(".loader-bottom", { yPercent: 100, duration: 1, ease: "expo.inOut" }, "<")
        .call(onReveal, null, "-=0.55");
    },
    { scope: ref }
  );

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]">
      <div className="loader-top absolute inset-x-0 top-0 h-[50.5%] bg-ink" />
      <div className="loader-bottom absolute inset-x-0 bottom-0 h-[50.5%] bg-ink" />
      <div className="loader-inner absolute inset-0 flex flex-col items-center justify-center gap-3.5 text-cream">
        <span
          ref={countRef}
          className="font-serif text-[clamp(80px,12vw,160px)] font-light leading-none tracking-[-0.05em] tabular-nums"
        >
          0
        </span>
        <span className="block h-px w-[180px] overflow-hidden bg-line-dark">
          <span className="loader-bar block h-full origin-left scale-x-0 bg-amber" />
        </span>
        <span className="text-sm text-mute-dark">{t("brand.name")}</span>
      </div>
    </div>
  );
};

export default Loader;
