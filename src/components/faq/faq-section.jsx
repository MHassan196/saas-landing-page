import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import SectionHeading from "../common/section-heading";
import Reveal, { ease } from "../common/reveal";

const FAQItem = ({ item, index, open, onToggle }) => {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <Reveal delay={index * 0.06} y={16} className="border-b border-line">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="font-display text-lg font-semibold tracking-tight sm:text-xl">
            {item.title}
          </span>
          <span className="relative h-5 w-5 shrink-0 text-ink" aria-hidden="true">
            <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 rounded bg-current" />
            <span
              className={`absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 rounded bg-current transition-transform duration-300 ${
                open ? "scale-y-0" : "scale-y-100"
              }`}
            />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 pr-10 text-base leading-relaxed text-mute">
              {item.content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
};

const FAQSection = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);
  const items = t("faq.items", { returnObjects: true });

  return (
    <section id="faq" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading title={t("faq.sectionTitle")} />
        <div className="mt-10 border-t border-line sm:mt-14">
          {items.map((item, index) => (
            <FAQItem
              key={item.title}
              item={item}
              index={index}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
