import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, DESKTOP, MOBILE, EASE_OUT, riseWords } from "../../lib/gsap";
import { SplitWords } from "../common/split-text";

const IMAGES = [assetImages.discover, assetImages.tailored, assetImages.noLimits];
const pad = (n) => String(n).padStart(2, "0");

/**
 * On desktop the section pins and vertical scrolling slides the three panels
 * sideways; each photo wipes in as its panel arrives. On smaller screens the
 * panels stack and rise in one by one.
 */
const FeatureSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const items = t("featuresSection.items", { returnObjects: true });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        riseWords(".split-word", ".features-heading");
      });

      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const rail = ref.current.querySelector(".features-rail");
        const panels = gsap.utils.toArray(".features-panel");
        const bar = ref.current.querySelector(".features-bar");
        const counter = ref.current.querySelector(".features-now");
        const distance = () => rail.scrollWidth - window.innerWidth;

        const slide = gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (st) => gsap.set(bar, { scaleX: st.progress }),
          },
        });

        panels.forEach((panel, i) => {
          const pic = panel.querySelector(".features-pic");
          const img = pic.querySelector("img");

          if (i === 0) {
            const enter = { trigger: ref.current, start: "top 60%" };
            gsap.fromTo(pic, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", scrollTrigger: enter });
            gsap.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: EASE_OUT, scrollTrigger: { ...enter } });
          } else {
            const along = { trigger: panel, containerAnimation: slide, scrub: true };
            gsap.fromTo(pic, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { ...along, start: "left 95%", end: "left 45%" } });
            gsap.fromTo(img, { scale: 1.3, xPercent: 10 }, { scale: 1, xPercent: 0, ease: "none", scrollTrigger: { ...along, start: "left 95%", end: "left 30%" } });
          }

          ScrollTrigger.create({
            trigger: panel,
            containerAnimation: slide,
            start: "left 55%",
            end: "right 55%",
            onToggle: (st) => {
              panel.dataset.active = st.isActive;
              if (st.isActive) counter.textContent = pad(i + 1);
            },
          });
        });
        panels[0].dataset.active = true;

        return () => panels.forEach((panel) => delete panel.dataset.active);
      });

      mm.add(`${MOTION_OK} and ${MOBILE}`, () => {
        gsap.utils.toArray(".features-panel").forEach((panel) => {
          gsap.from(panel, { y: 60, opacity: 0, duration: 1, ease: EASE_OUT, scrollTrigger: { trigger: panel, start: "top 85%" } });
        });
      });
    },
    { scope: ref }
  );

  return (
    <section
      id="features"
      ref={ref}
      className="overflow-hidden bg-ink py-24 text-cream lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pb-14 lg:pt-28"
    >
      <div className="container-page mb-11 flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-mute-dark">{t("featuresSection.label")}</p>
          <h2 className="features-heading heading-xl mt-3.5 max-w-[760px]">
            <SplitWords text={t("featuresSection.title")} />
          </h2>
        </div>
        <div aria-hidden="true" className="hidden lg:block">
          <div className="flex items-baseline gap-2.5 font-serif text-[clamp(40px,4vw,64px)] font-light tracking-[-0.04em]">
            <span className="features-now">01</span>
            <small className="font-sans text-sm tracking-normal text-mute-dark">/ {pad(items.length)}</small>
          </div>
          <div className="mt-3.5 h-0.5 w-[min(260px,40vw)] bg-line-dark">
            <i className="features-bar block h-full origin-left scale-x-0 bg-amber" />
          </div>
        </div>
      </div>

      <div className="features-rail flex flex-col gap-7 px-pad will-change-transform lg:w-max lg:flex-row">
        {items.map((item, i) => (
          <article
            key={item.title}
            className="features-panel group grid overflow-hidden rounded-[30px] border border-line-dark bg-ink-2 lg:h-[min(560px,58svh)] lg:w-[min(880px,78vw)] lg:shrink-0 lg:grid-cols-[1fr_1.1fr]"
          >
            <div className="flex flex-col justify-between gap-6 p-[clamp(24px,3vw,44px)]">
              <div className="font-serif text-[clamp(64px,7vw,110px)] font-light leading-[0.8] text-amber transition-colors duration-500 lg:text-ink-3 lg:group-data-[active=true]:text-amber">
                {pad(i + 1)}
              </div>
              <div>
                <h3 className="font-serif text-[clamp(34px,3.4vw,52px)] font-[350] tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-2 text-[15px] font-medium text-amber">{item.subtitle}</p>
                <p className="mt-4 text-[15px] leading-[1.6] text-mute-dark">{item.description}</p>
              </div>
            </div>
            <div className="features-pic m-3 h-[260px] overflow-hidden rounded-[20px] lg:h-auto">
              <img src={IMAGES[i]} alt="" className="h-full w-full object-cover" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
