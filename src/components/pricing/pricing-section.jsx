import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { urls } from "../../constants/urls";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, EASE_OUT, riseWords } from "../../lib/gsap";
import Button from "../buttons/button";
import { SplitWords } from "../common/split-text";

const PLANS = [
  { key: "free", href: urls.freePlan, featured: false },
  { key: "pro", href: urls.proPlan, featured: true },
  { key: "business", href: urls.businessPlan, featured: false },
];

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-amber">
    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PricingSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        riseWords(".split-word", ".pricing-heading");

        // Cards are dealt in from below, fanning slightly from the middle one
        gsap.from(".pricing-plan", {
          y: 120,
          rotate: (i) => (i - 1) * 4,
          opacity: 0,
          duration: 1.3,
          stagger: 0.12,
          ease: EASE_OUT,
          scrollTrigger: { trigger: ".pricing-plans", start: "top 80%" },
        });

        const amounts = gsap.utils.toArray(".pricing-amount");
        const prices = amounts.map((el) => el.textContent);
        amounts.forEach((el, i) => {
          const target = Number(prices[i]);
          const counter = { value: 0 };
          el.textContent = "0";
          ScrollTrigger.create({
            trigger: el,
            start: "top 95%",
            once: true,
            onEnter: () =>
              gsap.to(counter, {
                value: target,
                duration: 1.6,
                ease: "power3.out",
                onUpdate: () => (el.textContent = Math.round(counter.value)),
              }),
          });
        });
        return () => amounts.forEach((el, i) => (el.textContent = prices[i]));
      });
    },
    { scope: ref }
  );

  return (
    <section id="pricing" ref={ref} className="bg-ink py-section text-cream">
      <div className="container-page">
        <h2 className="pricing-heading heading-xl text-center">
          <SplitWords text={t("pricingSection.title")} />
        </h2>
        <div className="pricing-plans mt-[clamp(48px,6vw,72px)] grid items-center gap-5 lg:grid-cols-[1fr_1.06fr_1fr]">
          {PLANS.map(({ key, href, featured }) => {
            const plan = t(`pricingSection.plans.${key}`, { returnObjects: true });
            return (
              <div key={key} className="pricing-plan">
                <div
                  className={`rounded-[28px] border px-[clamp(28px,3vw,40px)] transition-[transform,border-color] duration-500 ease-swift hover:-translate-y-2 hover:border-amber ${
                    featured ? "border-amber/45 bg-ink-3 py-[clamp(36px,4vw,52px)]" : "border-line-dark bg-ink-2 py-[clamp(28px,3vw,40px)]"
                  }`}
                >
                  <h3 className="text-base font-medium text-cream/85">{plan.title}</h3>
                  <p className="mt-[18px] font-serif text-[clamp(60px,6vw,86px)] font-light leading-none tracking-[-0.05em] tabular-nums">
                    $<span className="pricing-amount">{plan.price}</span>
                  </p>
                  <p className="mt-3 text-[14.5px] leading-[1.5] text-mute-dark">{plan.description}</p>
                  <ul className="my-[26px] mb-[30px] grid gap-3 text-[14.5px]">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <Check />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    label={plan.buttonText}
                    href={href}
                    variant={featured ? "amber" : "outlineLight"}
                    className="w-full"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
