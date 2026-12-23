import React, { forwardRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { socialRedirectUrls, urls } from "../../constants/urls";
import useSmoothScroll from "../../hooks/use-smooth-scroll";
import { gsap, useGSAP, MOTION_OK, EASE_OUT } from "../../lib/gsap";
import Button from "../buttons/button";
import { SplitChars } from "../common/split-text";

const SOCIALS = [
  { label: "Instagram", href: socialRedirectUrls.instagram },
  { label: "Facebook", href: socialRedirectUrls.facebook },
  { label: "LinkedIn", href: socialRedirectUrls.linkedIn },
  { label: "Twitter", href: socialRedirectUrls.twitter },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const linkClass = "link-draw text-[15px] text-cream/85 transition-colors hover:text-amber";

const ExternalLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
    {children}
  </a>
);

const ColumnTitle = ({ children }) => <h2 className="mb-4 text-[13px] font-medium text-mute-dark">{children}</h2>;

/**
 * Site footer. When `revealed`, it sits fixed under the page (see
 * useFooterReveal) and its wordmark rises as the content above slides away.
 */
const Footer = forwardRef(({ contentRef, revealed }, ref) => {
  const { t } = useTranslation();
  const scrollTo = useSmoothScroll();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | invalid | done

  const handleSubmit = (e) => {
    e.preventDefault();
    const valid = EMAIL_PATTERN.test(email.trim());
    // NOTE: front-end only; connect this to your newsletter provider.
    setStatus(valid ? "done" : "invalid");
    if (valid) setEmail("");
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const footer = ref.current;
        // A fixed footer never moves, so track the content's bottom edge instead
        const scrollTrigger = revealed
          ? { trigger: contentRef.current, start: "bottom bottom", end: () => `+=${footer.offsetHeight}`, scrub: true }
          : { trigger: ".footer-wordmark", start: "top 95%" };

        const tl = gsap.timeline({ scrollTrigger });
        if (revealed) tl.fromTo(".footer-inner", { y: -120, opacity: 0.2 }, { y: 0, opacity: 1, ease: "none" }, 0);
        tl.fromTo(
          ".footer-wordmark .split-char",
          { yPercent: 100 },
          { yPercent: 0, stagger: 0.04, ease: revealed ? "none" : EASE_OUT, duration: revealed ? 0.5 : 1 },
          revealed ? 0.2 : 0
        );
      });
    },
    { scope: ref, dependencies: [contentRef, revealed], revertOnUpdate: true }
  );

  return (
    <footer
      ref={ref}
      className={`overflow-x-clip bg-ink pb-8 pt-[clamp(60px,7vw,90px)] text-cream ${revealed ? "fixed inset-x-0 bottom-0 z-[1]" : "relative"}`}
    >
      <div className="footer-inner container-page">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <p className="font-serif text-[28px] font-medium tracking-[-0.02em]">{t("brand.name")}</p>

          <div>
            <ColumnTitle>{t("footer.getStarted")}</ColumnTitle>
            <ul className="grid gap-2.5">
              <li>
                <ExternalLink href={urls.dijinx}>{t("footer.getStarted")}</ExternalLink>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo("demo")} className={linkClass}>
                  {t("footer.watchDemo")}
                </button>
              </li>
            </ul>
            <div className="mt-7">
              <ColumnTitle>{t("footer.followUs")}</ColumnTitle>
              <ul className="grid gap-2.5">
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <ExternalLink href={social.href}>{social.label}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <ColumnTitle>{t("footer.help")}</ColumnTitle>
            <ul className="grid gap-2.5">
              {["terms", "privacy", "feedback", "helpDesk"].map((key) => (
                <li key={key}>
                  <ExternalLink href={urls.dijinx}>{t(`footer.${key}`)}</ExternalLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnTitle>{t("footer.subscribe")}</ColumnTitle>
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                {t("footer.emailLabel")}
              </label>
              <div
                className={`flex rounded-full border p-[5px] transition-colors focus-within:border-amber ${
                  status === "invalid" ? "border-rose-400" : "border-line-dark"
                }`}
              >
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder={t("footer.emailPlaceholder")}
                  autoComplete="email"
                  aria-invalid={status === "invalid"}
                  aria-describedby="newsletter-status"
                  className="min-w-0 flex-1 bg-transparent px-3.5 text-sm text-cream placeholder:text-mute-dark focus:outline-none"
                />
                <Button label={t("footer.subscribeButton")} type="submit" size="sm" />
              </div>
              <p
                id="newsletter-status"
                role="status"
                className={`mt-2.5 min-h-[1.25rem] text-[13px] ${status === "done" ? "text-emerald-300" : "text-rose-300"}`}
              >
                {status === "done" && t("footer.subscribeThanks")}
                {status === "invalid" && t("footer.subscribeInvalid")}
              </p>
            </form>
          </div>
        </div>

        {/* Sized from the content width (page width minus side padding) so the
            whole name always fits on one line. The optical size is pinned
            because Fraunces widens its letters at small sizes, which would
            break the width-to-size ratio on phones. */}
        <p className="footer-wordmark mt-[clamp(50px,7vw,90px)] overflow-hidden whitespace-nowrap font-serif text-[length:calc((min(100vw,1440px)_-_2_*_clamp(20px,4vw,56px))_/_6.1)] font-light [font-variation-settings:'opsz'_144] leading-[0.9] tracking-[-0.06em] text-[#2A2430]">
          <SplitChars text={t("brand.name")} />
        </p>

        <div className="mt-7 border-t border-line-dark pt-[22px] text-[13px] text-mute-dark">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  );
});

export default Footer;
