import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import BrowserFrame from "../common/browser-frame";
import Reveal, { ease } from "../common/reveal";

const IMAGES = [assetImages.discover, assetImages.tailored, assetImages.noLimits];

const FeatureBlock = ({ item, index, active, onActive, previewUrl }) => {
  const ref = useRef(null);
  // The block crossing the vertical middle of the viewport becomes active.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div
      ref={ref}
      id={`feature-${index}`}
      className="flex flex-col justify-center py-10 first:pt-0 lg:min-h-[75vh] lg:py-16 lg:first:pt-16"
    >
      <div
        className={`transition-opacity duration-500 ${
          active ? "lg:opacity-100" : "lg:opacity-30"
        }`}
      >
        <h3 className="max-w-xl text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1] tracking-[-0.03em]">
          {item.subtitle}
        </h3>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-mute sm:text-lg">
          {item.description}
        </p>

        {/* Inline preview on tablets & phones (desktop uses the sticky stage) */}
        <Reveal className="mt-8 lg:hidden" y={32}>
          <BrowserFrame url={previewUrl}>
            <img
              src={IMAGES[index]}
              alt={item.subtitle}
              loading="lazy"
              className="aspect-[1104/666] w-full object-cover"
            />
          </BrowserFrame>
        </Reveal>
      </div>
    </div>
  );
};

const FeatureSection = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const items = t("featuresSection.items", { returnObjects: true });
  const previewUrl = t("featuresSection.previewUrl");

  const jumpTo = useCallback((index) => {
    document
      .getElementById(`feature-${index}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  return (
    <section id="features" className="px-5 py-12 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[76rem] items-start gap-x-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          {items.map((item, index) => (
            <FeatureBlock
              key={item.title}
              item={item}
              index={index}
              active={active === index}
              onActive={setActive}
              previewUrl={previewUrl}
            />
          ))}
        </div>

        {/* Sticky stage (desktop) */}
        <div className="sticky top-[max(6rem,calc(50vh-16rem))] hidden self-start lg:block">
          <BrowserFrame url={previewUrl}>
            <div className="relative aspect-[1104/666] overflow-hidden bg-sand">
              {IMAGES.map((src, i) => (
                <motion.img
                  key={src}
                  src={src}
                  alt={items[i].subtitle}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={false}
                  animate={{
                    opacity: active === i ? 1 : 0,
                    scale: active === i ? 1 : 1.05,
                  }}
                  transition={{ duration: 0.7, ease }}
                />
              ))}
            </div>
          </BrowserFrame>

          <div
            role="tablist"
            aria-label="Features"
            className="mt-6 flex items-center justify-center gap-8"
          >
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => jumpTo(i)}
                className={`relative pb-2 text-sm font-semibold transition-colors duration-300 ${
                  active === i ? "text-ink" : "text-mute hover:text-ink"
                }`}
              >
                {item.title}
                <span
                  className={`absolute inset-x-0 bottom-0 h-0.5 origin-left rounded bg-ink transition-transform duration-500 ${
                    active === i ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
