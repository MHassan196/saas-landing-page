import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { gsap, useGSAP, MOTION_OK, REDUCED, EASE_OUT } from "../../lib/gsap";
import Odometer, { odometerOffset } from "./odometer";

const StatsSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const items = t("stats.items", { returnObjects: true });

  useGSAP(
    () => {
      const strips = gsap.utils.toArray(".odometer-strip");
      const mm = gsap.matchMedia();

      mm.add(REDUCED, () => {
        strips.forEach((strip) => gsap.set(strip, { yPercent: odometerOffset(strip.dataset.digit) }));
      });

      mm.add(MOTION_OK, () => {
        gsap.from(".stats-rule", {
          scaleX: 0,
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        });

        gsap.utils.toArray(".stat").forEach((stat, i) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: stat, start: "top 88%" }, delay: i * 0.15 });
          stat.querySelectorAll(".odometer-strip").forEach((strip, j) => {
            tl.to(strip, { yPercent: odometerOffset(strip.dataset.digit), duration: 2 + j * 0.25, ease: EASE_OUT }, 0);
          });
          tl.from(stat.querySelector(".odometer-suffix"), { scale: 0, rotate: -90, duration: 0.8, ease: "back.out(2)" }, 1);
          tl.from(stat.querySelectorAll(".stat-copy"), { y: 24, opacity: 0, duration: 1, stagger: 0.08, ease: EASE_OUT }, 0.2);
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="stats" className="bg-cream pb-[clamp(100px,12vw,160px)]">
      <div className="container-page">
        <div className="stats-rule h-px origin-left bg-line-light" />
        <div className="grid lg:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={item.title}
              className={`stat pt-8 lg:px-7 lg:pt-10 ${i > 0 ? "lg:border-l lg:border-line-light" : "lg:pl-0"}`}
            >
              <Odometer value={item.value} suffix={item.suffix} />
              <h3 className="stat-copy mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="stat-copy mt-2 max-w-[300px] text-[15px] leading-[1.55] text-mute-light">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
