import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLenis } from "lenis/react";
import { urls } from "../../../constants/urls";
import useSmoothScroll from "../../../hooks/use-smooth-scroll";
import useActiveSection from "../../../hooks/use-active-section";
import Button from "../../buttons/button";

const NAV_TARGETS = ["demo", "features", "pricing", "faq"];

/**
 * Floating pill nav. It slides in with the hero intro, hides while scrolling
 * down and comes back on any scroll up.
 */
const Navbar = ({ ready }) => {
  const { t } = useTranslation();
  const scrollTo = useSmoothScroll();
  const active = useActiveSection(NAV_TARGETS);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const lenis = useLenis(({ scroll, direction }) => {
    setHidden(direction === 1 && scroll > 300);
  });

  // While the mobile menu is open: freeze the page, close on Escape or on
  // growing to desktop width.
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, lenis]);

  const go = (target) => {
    setOpen(false);
    // Let the menu release the scroll lock first
    requestAnimationFrame(() => scrollTo(target));
  };

  const shown = ready && (!hidden || open);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-4 z-[100] px-pad transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          shown ? "translate-y-0" : "-translate-y-[150%]"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1328px] items-center justify-between gap-5 rounded-full border border-line-dark bg-ink/80 py-2 pl-[22px] pr-2 text-cream backdrop-blur-md"
        >
          <button type="button" onClick={() => go("home")} className="font-serif text-xl font-medium tracking-[-0.02em]">
            {t("brand.name")}
          </button>

          <ul className="hidden gap-8 text-[14.5px] text-cream/80 lg:flex">
            {NAV_TARGETS.map((target) => (
              <li key={target}>
                <button
                  type="button"
                  onClick={() => go(target)}
                  aria-current={active === target}
                  className="link-draw transition-colors hover:text-cream aria-[current=true]:text-amber"
                >
                  {t(`navItems.${target}`)}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Button label={t("navCta")} href={urls.dijinx} size="sm" magnetic className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("menuClose") : t("menuOpen")}
              className="relative h-11 w-11 rounded-full bg-cream/10 lg:hidden"
            >
              <span
                className={`absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-cream transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-[3px]"
                }`}
              />
              <span
                className={`absolute left-1/2 top-1/2 h-px w-4 -translate-x-1/2 bg-cream transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-[3px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        data-open={open}
        inert={open ? undefined : ""}
        className="group invisible fixed inset-0 z-[90] flex flex-col bg-ink px-pad pb-10 pt-28 text-cream opacity-0 transition-[opacity,visibility] duration-300 data-[open=true]:visible data-[open=true]:opacity-100 lg:hidden"
      >
        <ul>
          {NAV_TARGETS.map((target, i) => (
            <li
              key={target}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
              className="translate-y-6 border-b border-line-dark opacity-0 transition-[transform,opacity] duration-500 ease-swift group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100"
            >
              <button
                type="button"
                onClick={() => go(target)}
                className="w-full py-5 text-left font-serif text-4xl font-light tracking-[-0.03em]"
              >
                {t(`navItems.${target}`)}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button label={t("navCta")} href={urls.dijinx} arrow className="w-full" />
        </div>
      </div>
    </>
  );
};

export default Navbar;
