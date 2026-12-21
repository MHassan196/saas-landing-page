import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import SectionHeading from "../common/section-heading";

const PHOTOS = [
  { src: assetImages.free1, ratio: "aspect-[3/4]", offset: "mt-0", speed: 50 },
  { src: assetImages.free2, ratio: "aspect-[3/4.3]", offset: "mt-8 sm:mt-16", speed: -30 },
  { src: assetImages.free3, ratio: "aspect-[3/4]", offset: "mt-3 sm:mt-6", speed: 70 },
];

const Photo = ({ photo, alt, progress, reduce }) => {
  // Each column drifts at its own pace for a subtle sense of depth.
  const y = useTransform(progress, [0, 1], [reduce ? 0 : photo.speed, reduce ? 0 : -photo.speed]);

  return (
    <motion.div style={{ y }} className={photo.offset}>
      <div className={`overflow-hidden rounded-2xl sm:rounded-3xl ${photo.ratio}`}>
        <img
          src={photo.src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-105"
        />
      </div>
    </motion.div>
  );
};

const GallerySection = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const alts = t("gallery.alts", { returnObjects: true });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section id="gallery" ref={ref} className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title={t("gallery.title")} description={t("gallery.description")} />

        <div className="mt-14 grid grid-cols-3 gap-3 pb-10 sm:mt-20 sm:gap-6 sm:pb-16">
          {PHOTOS.map((photo, i) => (
            <Photo
              key={photo.src}
              photo={photo}
              alt={alts[i]}
              progress={scrollYProgress}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
