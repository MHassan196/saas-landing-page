import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetIcons } from "../../constants/assets";
import { urls } from "../../constants/urls";
import SectionHeading from "../common/section-heading";
import Reveal from "../common/reveal";
import CtaButton from "../buttons/cta-button/cta-button";

const PLANS = [
  { key: "free", href: urls.freePlan, featured: false },
  { key: "pro", href: urls.proPlan, featured: true },
  { key: "business", href: urls.businessPlan, featured: false },
];

const PlanCard = ({ plan, href, featured }) => (
  <div
    className={`flex h-full flex-col rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9 ${
      featured ? "border-ink bg-ink text-white" : "border-line bg-white"
    }`}
  >
    <h3 className={`text-2xl ${featured ? "text-white" : ""}`}>{plan.title}</h3>
    <p
      className={`mt-2 max-w-[17rem] text-[15px] leading-relaxed sm:min-h-[3.1rem] ${
        featured ? "text-white/65" : "text-mute"
      }`}
    >
      {plan.description}
    </p>

    <div className="mt-8 flex items-start gap-1">
      <span className={`mt-2 text-2xl font-medium ${featured ? "text-white/60" : "text-mute"}`}>
        $
      </span>
      <span className="font-display text-7xl font-semibold leading-none tracking-[-0.04em]">
        {plan.price}
      </span>
    </div>

    <ul
      className={`mt-8 space-y-4 border-t pt-8 ${featured ? "border-white/15" : "border-line"}`}
    >
      {plan.features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-[15px]">
          <img src={assetIcons.check} alt="" className="mt-0.5 h-5 w-5 shrink-0" />
          {feature}
        </li>
      ))}
    </ul>

    <div className="mt-auto pt-10">
      {featured ? (
        <CtaButton label={plan.buttonText} href={href} className="w-full" />
      ) : (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.98 }}
          className="inline-flex w-full items-center justify-center rounded-xl border border-line bg-white px-6 py-3.5 text-[15px] font-semibold text-ink transition-colors duration-200 hover:border-ink sm:text-base"
        >
          {plan.buttonText}
        </motion.a>
      )}
    </div>
  </div>
);

const PricingSection = () => {
  const { t } = useTranslation();

  return (
    <section id="pricing" className="bg-sand px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[76rem]">
        <SectionHeading title={t("pricingSection.title")} />

        <div className="mt-12 grid items-stretch gap-5 sm:mt-16 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((config, i) => (
            <Reveal key={config.key} delay={i * 0.1}>
              <PlanCard
                plan={t(`pricingSection.plans.${config.key}`, { returnObjects: true })}
                href={config.href}
                featured={config.featured}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
