import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { urls } from "../../constants/urls";
import { gsap, useGSAP, MOTION_OK, EASE_OUT } from "../../lib/gsap";
import Button from "../buttons/button";
import { SplitChars } from "../common/split-text";

// Photo strip along the bottom edge; taller columns rise from further down
const STRIP = [
  { image: assetImages.free2, height: "72%", travel: 80, edge: true },
  { image: assetImages.discover, height: "86%", travel: 180 },
  { image: assetImages.free1, height: "100%", travel: 280 },
  { image: assetImages.tailored, height: "86%", travel: 180 },
  { image: assetImages.free3, height: "72%", travel: 80, edge: true },
];

const CtaSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Letters gather from a wide spread into the heading as it scrolls in
        const chars = gsap.utils.toArray(".split-char");
        const middle = (chars.length - 1) / 2;
        gsap.fromTo(
          chars,
          { x: (i) => (i - middle) * 34, opacity: 0 },
          { x: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 25%", scrub: 0.8 } }
        );

        gsap.from(".cta-copy", {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: EASE_OUT,
          scrollTrigger: { trigger: ".cta-copy", start: "top 85%" },
        });

        gsap.utils.toArray(".cta-photo").forEach((img) => {
          gsap.fromTo(
            img,
            { y: Number(img.dataset.travel) },
            { y: 0, ease: "none", scrollTrigger: { trigger: ".cta-strip", start: "top bottom", end: "bottom bottom", scrub: true } }
          );
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="overflow-hidden bg-amber pt-section text-center text-ink">
      <h2 className="px-pad font-serif text-[clamp(60px,13vw,200px)] font-light leading-[0.86] tracking-[-0.06em]">
        <SplitChars text={t("ctaSection.title")} accent={t("ctaSection.titleAccent")} />
      </h2>
      <p className="cta-copy mx-auto mt-8 max-w-[560px] px-5 text-[17px] leading-[1.6] text-amber-text">
        {t("ctaSection.description")}
      </p>
      <div className="cta-copy mt-9">
        <Button label={t("ctaSection.buttonLabel")} href={urls.dijinx} variant="ink" size="lg" arrow magnetic />
      </div>
      <div className="cta-strip mt-[clamp(60px,8vw,100px)] flex h-[clamp(220px,26vw,380px)] items-end justify-center gap-[clamp(8px,1.2vw,16px)]">
        {STRIP.map((photo) => (
          <img
            key={photo.image}
            src={photo.image}
            alt=""
            data-travel={photo.travel}
            style={{ height: photo.height }}
            className={`cta-photo w-[clamp(110px,15vw,220px)] rounded-t-[22px] object-cover ${photo.edge ? "hidden sm:block" : ""}`}
          />
        ))}
      </div>
    </section>
  );
};

export default CtaSection;
