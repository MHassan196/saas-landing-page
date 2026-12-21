import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetIcons } from "../../constants/assets";
import { socialRedirectUrls, urls } from "../../constants/urls";
import useSmoothScroll from "../../hooks/use-smooth-scroll";
import Reveal from "../common/reveal";

const SOCIALS = [
  { key: "facebook", label: "Facebook", href: socialRedirectUrls.facebook, icon: assetIcons.facebook },
  { key: "instagram", label: "Instagram", href: socialRedirectUrls.instagram, icon: assetIcons.instagram },
  { key: "twitter", label: "Twitter", href: socialRedirectUrls.twitter, icon: assetIcons.twitter },
  { key: "linkedin", label: "LinkedIn", href: socialRedirectUrls.linkedIn, icon: assetIcons.linkedin },
];

const linkClass =
  "text-[15px] text-mute transition-colors duration-200 hover:text-ink";

const FooterLink = ({ href, onClick, children }) =>
  href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={linkClass}>
      {children}
    </button>
  );

const Footer = () => {
  const { t } = useTranslation();
  const scrollTo = useSmoothScroll();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | invalid | done

  const handleSubmit = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    // NOTE: front-end only — connect this to your newsletter provider.
    setStatus(valid ? "done" : "invalid");
    if (valid) setEmail("");
  };

  return (
    <footer className="border-t border-line px-5 pt-16 sm:px-8">
      <div className="mx-auto max-w-[76rem]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.5fr] lg:gap-10">
          <Reveal>
            <p className="font-display text-xl font-bold tracking-tight">{t("brand.name")}</p>
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold">{t("footer.followUs")}</p>
              <div className="flex gap-2.5">
                {SOCIALS.map((social) => (
                  <motion.a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white transition-colors duration-200 hover:border-ink"
                  >
                    <img src={social.icon} alt="" className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="space-y-3.5">
              <li>
                <FooterLink href={urls.dijinx}>{t("footer.getStarted")}</FooterLink>
              </li>
              <li>
                <FooterLink onClick={() => scrollTo("demo")}>{t("footer.watchDemo")}</FooterLink>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="space-y-3.5">
              <li><FooterLink href={urls.dijinx}>{t("footer.terms")}</FooterLink></li>
              <li><FooterLink href={urls.dijinx}>{t("footer.privacy")}</FooterLink></li>
              <li><FooterLink href={urls.dijinx}>{t("footer.feedback")}</FooterLink></li>
              <li><FooterLink href={urls.dijinx}>{t("footer.helpDesk")}</FooterLink></li>
            </ul>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="text-sm font-semibold">{t("footer.subscribe")}</p>
            <form onSubmit={handleSubmit} noValidate className="mt-4">
              <label htmlFor="newsletter-email" className="sr-only">
                {t("footer.emailLabel")}
              </label>
              <div
                className={`flex items-center gap-2 rounded-xl border bg-white p-1.5 pl-4 transition-colors duration-200 focus-within:border-ink ${
                  status === "invalid" ? "border-rose-500" : "border-line"
                }`}
              >
                <img src={assetIcons.email} alt="" className="h-5 w-5 shrink-0" />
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
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ink placeholder:text-mute/60 focus:outline-none"
                />
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="shrink-0 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/85"
                >
                  {t("footer.subscribeButton")}
                </motion.button>
              </div>
              <p
                id="newsletter-status"
                role="status"
                className={`mt-2 min-h-[1.25rem] text-[13px] ${
                  status === "done" ? "text-emerald-700" : "text-rose-600"
                }`}
              >
                {status === "done" && t("footer.subscribeThanks")}
                {status === "invalid" && t("footer.subscribeInvalid")}
              </p>
            </form>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-line py-7 text-center text-sm text-mute sm:text-left">
          {t("footer.copyright", { year: new Date().getFullYear() })}{" "}
          <a
            href={urls.dijinx}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-ink"
          >
            {t("footer.poweredBy")}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
