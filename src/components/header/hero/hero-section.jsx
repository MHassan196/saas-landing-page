import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../../constants/assets";
import useSmoothScroll from "../../../hooks/use-smooth-scroll";
import CtaButton from "../../buttons/cta-button/cta-button";
import SecondaryButton from "../../buttons/secondary-button/secondary-button";
import { ease } from "../../common/reveal";

/** Round icon badge from the original brand assets, floating gently. */
const Badge = ({ icon, color, className, delay, floatClass }) => (
  <motion.div
    aria-hidden="true"
    initial={{ opacity: 0, scale: 0.4 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    className={`absolute z-20 ${className}`}
  >
    <div
      className={`grid h-12 w-12 place-items-center rounded-full shadow-[0_10px_24px_-8px_rgba(21,18,27,0.35)] sm:h-16 sm:w-16 ${floatClass}`}
      style={{ backgroundColor: color }}
    >
      <img src={icon} alt="" className="h-6 w-6 sm:h-8 sm:w-8" />
    </div>
  </motion.div>
);

const Hero = () => {
  const { t } = useTranslation();
  const scrollTo = useSmoothScroll();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  // Split into words so each can rise into view; real spaces stay in the DOM
  // so the heading reads naturally to assistive tech.
  const words = t("hero.title").split(" ");

  return (
    <section
      id="home"
      ref={ref}
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <motion.div style={{ y: textY }}>
          <h1 className="text-[clamp(2.6rem,5.2vw,4.6rem)] font-semibold leading-[1.03] tracking-[-0.04em]">
            {words.map((word, i) => (
              <React.Fragment key={`${word}-${i}`}>
                <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.15 + i * 0.07, duration: 0.8, ease }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < words.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
          >
            {t("hero.subText")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <CtaButton label={t("hero.cta")} />
            <SecondaryButton label={t("hero.viewDemo")} onClick={() => scrollTo("demo")} />
          </motion.div>
        </motion.div>

        <motion.div style={{ y: imageY }} className="relative mx-auto w-full max-w-[540px]">
          <div className="relative aspect-[673/694] w-full">
            {/* flat colour shapes behind the photo */}
            <div
              aria-hidden="true"
              className="absolute -bottom-[4%] -left-[5%] h-[62%] w-[62%] rounded-full bg-[#FBE7A6]"
            />

            <motion.img
              src={assetImages.heroImage}
              alt={t("hero.imageAlt")}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 1, ease }}
              className="relative z-10 h-full w-full rounded-tr-[22%] object-contain"
              fetchpriority="high"
            />

            <Badge
              icon={assetImages.video}
              color="#F59E0B"
              className="left-[2%] top-[20%]"
              delay={0.9}
              floatClass="animate-float"
            />
            <Badge
              icon={assetImages.yogaBall}
              color="#A855F7"
              className="bottom-[10%] left-[6%]"
              delay={1.05}
              floatClass="animate-float-delayed"
            />
            <Badge
              icon={assetImages.yogaMat}
              color="#0B78F5"
              className="right-[3%] top-[48%]"
              delay={1.2}
              floatClass="animate-float-slow"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
