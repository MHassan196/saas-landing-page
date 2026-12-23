import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { gsap, useGSAP, MOTION_OK, FINE_POINTER, riseWords } from "../../lib/gsap";
import { SplitWords } from "../common/split-text";

// Final fanned-out position of each card; the scroll animation starts them stacked
const CARDS = [
  { image: assetImages.free1, fan: { xPercent: -150, rotate: -9, y: 30 } },
  { image: assetImages.free2, fan: { xPercent: -50, rotate: 0, y: 0 } },
  { image: assetImages.free3, fan: { xPercent: 50, rotate: 9, y: 30 } },
];

const GallerySection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const alts = t("gallery.alts", { returnObjects: true });

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".gallery-card");
      cards.forEach((card, i) => gsap.set(card, CARDS[i].fan));

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        riseWords(".split-word", ".gallery-heading");
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".gallery-fan", start: "top 90%", end: "center 55%", scrub: 0.8 } });
        cards.forEach((card, i) => {
          tl.fromTo(
            card,
            { xPercent: -50, rotate: (i - 1) * 2, y: 50, scale: i === 1 ? 0.92 : 1 },
            { ...CARDS[i].fan, scale: 1, ease: "none" },
            0
          );
        });
      });

      // Each card tilts toward the cursor while hovered
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const cleanups = cards.map((card) => {
          const inner = card.firstElementChild;
          const rotateX = gsap.quickTo(inner, "rotationX", { duration: 0.6, ease: "power3.out" });
          const rotateY = gsap.quickTo(inner, "rotationY", { duration: 0.6, ease: "power3.out" });
          const scale = gsap.quickTo(inner, "scale", { duration: 0.6, ease: "power3.out" });
          const move = (e) => {
            const r = card.getBoundingClientRect();
            rotateX(((e.clientY - r.top) / r.height - 0.5) * -18);
            rotateY(((e.clientX - r.left) / r.width - 0.5) * 18);
            scale(1.04);
          };
          const leave = () => {
            rotateX(0);
            rotateY(0);
            scale(1);
          };
          card.addEventListener("mousemove", move);
          card.addEventListener("mouseleave", leave);
          return () => {
            card.removeEventListener("mousemove", move);
            card.removeEventListener("mouseleave", leave);
          };
        });
        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope: ref }
  );

  return (
    <section id="gallery" ref={ref} className="overflow-hidden bg-cream py-section text-center">
      <div className="container-page">
        <h2 className="gallery-heading heading-xl mx-auto max-w-[980px]">
          <SplitWords text={t("gallery.title")} />
        </h2>
        <div className="gallery-fan relative mt-[clamp(50px,6vw,80px)] h-[clamp(340px,44vw,580px)] [perspective:1400px]">
          {CARDS.map((card, i) => (
            <div
              key={card.image}
              className={`gallery-card absolute left-1/2 top-0 aspect-[330/520] w-[clamp(170px,23vw,330px)] ${i === 1 ? "z-[2]" : ""}`}
            >
              <div className="h-full w-full overflow-hidden rounded-3xl border-[6px] border-white bg-cream-2 shadow-[0_40px_80px_-30px_rgba(18,15,20,0.45)] [transform-style:preserve-3d]">
                <img src={card.image} alt={alts[i]} className="h-full w-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
