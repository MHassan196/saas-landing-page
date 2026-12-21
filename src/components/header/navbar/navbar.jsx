import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import useSmoothScroll from "../../../hooks/use-smooth-scroll";
import useActiveSection from "../../../hooks/use-active-section";
import CtaButton from "../../buttons/cta-button/cta-button";
import { ease } from "../../common/reveal";

const NAV_TARGETS = ["demo", "features", "pricing", "faq"];
const OBSERVED = ["home", "stats", "demo", "features", "gallery", "pricing", "faq", "cta"];
// Sections that belong to a nav item without having their own link
const NAV_ALIAS = { gallery: "features" };

const Navbar = () => {
  const { t } = useTranslation();
  const scrollTo = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const observed = useActiveSection(OBSERVED);
  const active = NAV_ALIAS[observed] || observed;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open; close on Escape or when
  // the viewport grows to desktop size.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const go = useCallback(
    (target) => {
      const wasOpen = open;
      setOpen(false);
      // let the scroll lock release before scrolling
      setTimeout(() => scrollTo(target), wasOpen ? 60 : 0);
    },
    [scrollTo, open]
  );

  const solid = scrolled || open;

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          solid
            ? "border-line bg-paper/85 backdrop-blur-lg"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          <button
            type="button"
            onClick={() => go("home")}
            className="font-display text-xl font-bold tracking-tight text-ink"
          >
            {t("brand.name")}
          </button>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_TARGETS.map((target) => (
              <li key={target}>
                <button
                  type="button"
                  onClick={() => go(target)}
                  className={`relative py-2 text-[15px] font-medium transition-colors duration-200 ${
                    active === target ? "text-ink" : "text-mute hover:text-ink"
                  }`}
                >
                  {t(`navItems.${target}`)}
                  {active === target && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <CtaButton label={t("navCta")} size="sm" className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("menuClose") : t("menuOpen")}
              className="relative -mr-2 h-11 w-11 lg:hidden"
            >
              <span
                className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 rounded bg-ink transition-all duration-300 ${
                  open ? "-translate-y-1/2 rotate-45" : "-translate-y-[5px]"
                }`}
              />
              <span
                className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 rounded bg-ink transition-all duration-300 ${
                  open ? "-translate-y-1/2 -rotate-45" : "translate-y-[3px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-paper px-5 pb-10 pt-24 sm:px-8 lg:hidden"
          >
            <ul>
              {NAV_TARGETS.map((target, i) => (
                <motion.li
                  key={target}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.06, duration: 0.45, ease }}
                  className="border-b border-line"
                >
                  <button
                    type="button"
                    onClick={() => go(target)}
                    className="flex w-full items-center justify-between py-5 text-left"
                  >
                    <span
                      className={`font-display text-3xl font-semibold tracking-tight ${
                        active === target ? "text-ink" : "text-ink/80"
                      }`}
                    >
                      {t(`navItems.${target}`)}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-mute"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.45, ease }}
              className="mt-8"
            >
              <CtaButton label={t("navCta")} className="w-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
