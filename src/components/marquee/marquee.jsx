import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useLenis } from "lenis/react";
import { gsap, useGSAP, MOTION_OK } from "../../lib/gsap";

const WordSet = ({ words }) => (
  <div className="flex items-center gap-11 whitespace-nowrap pr-11 font-serif text-[clamp(32px,4vw,52px)] tracking-[-0.02em]">
    {words.map((word) => (
      <React.Fragment key={word}>
        {word}
        <i className="inline-block h-3 w-3 rounded-full bg-ink" />
      </React.Fragment>
    ))}
  </div>
);

/**
 * Tilted amber ribbon of words. It drifts on its own, speeds up and leans
 * with scroll velocity, and reverses when the visitor scrolls up.
 */
const Marquee = () => {
  const { t } = useTranslation();
  const words = t("marquee", { returnObjects: true });
  const ref = useRef(null);
  const trackRef = useRef(null);
  const scroll = useRef({ velocity: 0, direction: 1 });

  useLenis(({ velocity, direction }) => {
    scroll.current.velocity = velocity;
    if (direction) scroll.current.direction = direction;
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const track = trackRef.current;
        const setX = gsap.quickSetter(track, "x", "px");
        const skewTo = gsap.quickTo(track, "skewX", { duration: 0.4, ease: "power3.out" });
        let setWidth = track.firstElementChild.offsetWidth;
        let x = 0;

        const measure = () => {
          setWidth = track.firstElementChild.offsetWidth;
        };
        const tick = () => {
          const s = scroll.current;
          x -= (1.1 + Math.min(Math.abs(s.velocity), 60) * 0.35) * s.direction * gsap.ticker.deltaRatio();
          if (x <= -setWidth) x += setWidth;
          if (x > 0) x -= setWidth;
          setX(x);
          skewTo(gsap.utils.clamp(-14, 14, -s.velocity * 0.5));
          s.velocity *= 0.92;
        };

        gsap.ticker.add(tick);
        window.addEventListener("resize", measure);
        return () => {
          gsap.ticker.remove(tick);
          window.removeEventListener("resize", measure);
        };
      });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-[3] -mx-[30px] -mt-[30px] -rotate-[1.6deg] overflow-hidden bg-amber py-[22px] text-ink"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <WordSet words={words} />
        <WordSet words={words} />
      </div>
    </div>
  );
};

export default Marquee;
