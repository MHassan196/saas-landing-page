import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, EASE_OUT, riseWords } from "../../lib/gsap";
import { SplitWords } from "../common/split-text";

const FaqItem = ({ id, item, open, onToggle }) => (
  <div className="faq-row border-b border-line-light">
    <h3>
      <button
        type="button"
        id={`${id}-button`}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        className="group flex w-full items-center justify-between gap-5 py-7 text-left text-[clamp(18px,1.6vw,22px)] font-medium tracking-[-0.01em]"
      >
        {item.title}
        <span
          aria-hidden="true"
          className={`grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full border text-xl transition-[background-color,color,transform,border-color] duration-500 ease-swift ${
            open ? "rotate-45 border-ink bg-ink text-amber" : "border-line-light group-hover:border-ink"
          }`}
        >
          +
        </span>
      </button>
    </h3>
    {/* Animating grid rows from 0fr to 1fr opens the panel to its natural height */}
    <div
      id={`${id}-panel`}
      role="region"
      aria-labelledby={`${id}-button`}
      onTransitionEnd={(e) => e.target === e.currentTarget && ScrollTrigger.refresh()}
      className={`grid transition-[grid-template-rows] duration-500 ease-swift ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
    >
      <div className="overflow-hidden">
        <p
          className={`max-w-[640px] pb-7 text-base leading-[1.65] text-mute-light transition-[opacity,transform] duration-500 ${
            open ? "translate-y-0 opacity-100 delay-100" : "translate-y-4 opacity-0"
          }`}
        >
          {item.content}
        </p>
      </div>
    </div>
  </div>
);

const FAQSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const items = t("faq.items", { returnObjects: true });
  const [openIndex, setOpenIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        riseWords(".split-word", ".faq-heading");
        gsap.from(".faq-row", {
          x: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.08,
          ease: EASE_OUT,
          scrollTrigger: { trigger: ".faq-list", start: "top 80%" },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section id="faq" ref={ref} className="bg-cream py-section">
      <div className="container-page grid items-start gap-[clamp(32px,5vw,64px)] lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="faq-heading heading-xl lg:sticky lg:top-[120px]">
          <SplitWords text={t("faq.sectionTitle")} />
        </h2>
        <div className="faq-list">
          {items.map((item, i) => (
            <FaqItem
              key={item.title}
              id={`faq-${i}`}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
