import React from "react";
import { useTranslation } from "react-i18next";
import CtaButton from "../buttons/cta-button/cta-button";
import Reveal from "../common/reveal";

const CtaSection = () => {
  const { t } = useTranslation();

  return (
    <section id="cta" className="px-5 pb-20 sm:px-8 lg:pb-28">
      <Reveal y={32}>
        <div className="mx-auto max-w-[76rem] rounded-[2rem] bg-ink px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24">
          <h2 className="mx-auto max-w-3xl text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] tracking-[-0.035em] text-white">
            {t("ctaSection.title")}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {t("ctaSection.description")}
          </p>
          <div className="mt-10 flex justify-center">
            <CtaButton label={t("ctaSection.buttonLabel")} />
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default CtaSection;
