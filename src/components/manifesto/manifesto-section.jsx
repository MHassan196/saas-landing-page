import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { gsap, useGSAP, MOTION_OK } from "../../lib/gsap";

const PILLS = [
  { at: 0.4, image: assetImages.free1 },
  { at: 0.75, image: assetImages.tailored },
];

/**
 * One large statement whose words fill from faint to ink as the visitor
 * scrolls, with small photo pills opening up inside the sentence.
 */
const ManifestoSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const words = t("gallery.description").split(" ");
  // Place each pill after the word at its share of the sentence
  const pillAfter = new Map(PILLS.map((p) => [Math.round(words.length * p.at) - 1, p.image]));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ".manifesto-text", start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          })
          .fromTo(".manifesto-word", { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none" })
          .fromTo(".manifesto-pill", { width: 0 }, { width: "2.2em", stagger: 0.8, duration: 0.8, ease: "power2.out" }, 0.3);
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="bg-cream pb-[clamp(80px,10vw,130px)] pt-[clamp(110px,14vw,190px)]">
      <div className="container-page">
        <p className="text-sm font-medium text-mute-light">{t("manifesto.label")}</p>
        <p className="manifesto-text mt-6 max-w-[1200px] font-serif text-[clamp(34px,5vw,72px)] font-[350] leading-[1.1] tracking-[-0.035em]">
          {words.map((word, i) => (
            <React.Fragment key={`${word}-${i}`}>
              <span className="manifesto-word inline-block">{word}</span>{" "}
              {pillAfter.has(i) && (
                <>
                  <span className="manifesto-pill mx-[0.08em] inline-block h-[0.9em] w-[2.2em] overflow-hidden rounded-full align-[-0.08em]">
                    <img src={pillAfter.get(i)} alt="" className="h-full w-full object-cover" />
                  </span>{" "}
                </>
              )}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
};

export default ManifestoSection;
