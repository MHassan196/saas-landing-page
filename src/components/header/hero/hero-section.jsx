import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../../constants/assets";
import { urls } from "../../../constants/urls";
import useSmoothScroll from "../../../hooks/use-smooth-scroll";
import { gsap, useGSAP, MOTION_OK, FINE_POINTER, EASE_OUT } from "../../../lib/gsap";
import Button from "../../buttons/button";
import { SplitWords } from "../../common/split-text";

const ARCH_RADIUS = "round 400px 400px 28px 28px";

/** Brand icon badge that drifts with the mouse; `depth` sets how far. */
const Badge = ({ icon, className, depth }) => (
  <div
    aria-hidden="true"
    data-depth={depth}
    className={`hero-badge absolute grid h-16 w-16 place-items-center rounded-full shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] sm:h-[76px] sm:w-[76px] ${className}`}
  >
    <img src={icon} alt="" className="h-8 w-8 sm:h-9 sm:w-9" />
  </div>
);

/**
 * Opening section. Its intro timeline waits for `ready`, so it can play as
 * the loader opens (or straight away when there is no loader).
 */
const Hero = ({ ready }) => {
  const { t } = useTranslation();
  const scrollTo = useSmoothScroll();
  const ref = useRef(null);
  const intro = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        intro.current = gsap
          .timeline({ paused: true })
          .from(".split-word", { yPercent: 115, duration: 1.3, stagger: 0.07, ease: EASE_OUT })
          .fromTo(
            ".hero-arch",
            { clipPath: `inset(100% 0% 0% 0% ${ARCH_RADIUS})` },
            { clipPath: `inset(0% 0% 0% 0% ${ARCH_RADIUS})`, duration: 1.5, ease: "expo.inOut" },
            0
          )
          .fromTo(".hero-arch img", { scale: 1.35 }, { scale: 1.08, duration: 2, ease: EASE_OUT }, 0.2)
          .from([".hero-lead", ".hero-ctas"], { y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: EASE_OUT }, 0.45)
          .from(".hero-badge", { scale: 0, duration: 0.9, stagger: 0.12, ease: "back.out(2)" }, 0.9);

        const scrub = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero-media", { y: 90, ease: "none", scrollTrigger: scrub });
        gsap.to(".hero-text", { y: -50, opacity: 0.3, ease: "none", scrollTrigger: { ...scrub } });

        return () => {
          intro.current = null;
        };
      });

      // The photo tilts toward the cursor and the badges drift at their own depth
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const tilt = ref.current.querySelector(".hero-tilt");
        const rotateX = gsap.quickTo(tilt, "rotationX", { duration: 0.8, ease: "power3.out" });
        const rotateY = gsap.quickTo(tilt, "rotationY", { duration: 0.8, ease: "power3.out" });
        const badges = gsap.utils.toArray(".hero-badge").map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }),
        }));
        const move = (e) => {
          const px = e.clientX / window.innerWidth - 0.5;
          const py = e.clientY / window.innerHeight - 0.5;
          rotateX(py * -8);
          rotateY(px * 10);
          badges.forEach((b) => {
            b.x(px * b.depth);
            b.y(py * b.depth);
          });
        };
        ref.current.addEventListener("mousemove", move);
        const section = ref.current;
        return () => section.removeEventListener("mousemove", move);
      });
    },
    { scope: ref }
  );

  useEffect(() => {
    if (ready) intro.current?.play();
  }, [ready]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink pb-24 pt-32 text-cream lg:pt-28"
    >
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div className="hero-text">
          <h1 className="font-serif text-[clamp(54px,8.6vw,132px)] font-[350] leading-[0.92] tracking-[-0.045em]">
            <SplitWords
              text={t("hero.title")}
              accent={t("hero.titleAccent")}
              accentClassName="font-light text-amber"
            />
          </h1>
          <p className="hero-lead mt-8 max-w-[540px] text-base leading-[1.65] text-cream/70 lg:text-lg">
            {t("hero.subText")}
          </p>
          <div className="hero-ctas mt-10 flex flex-wrap gap-3">
            <Button label={t("hero.cta")} href={urls.dijinx} arrow magnetic />
            <Button
              label={t("hero.viewDemo")}
              variant="outlineLight"
              magnetic
              onClick={() => scrollTo("demo")}
            />
          </div>
        </div>

        <div className="hero-media relative mx-auto h-[440px] w-full max-w-[420px] [perspective:1200px] lg:h-[min(640px,72svh)] lg:max-w-none">
          <div className="hero-tilt absolute inset-0 left-[8%] [transform-style:preserve-3d]">
            <div className="hero-arch absolute inset-0 overflow-hidden rounded-[400px_400px_28px_28px] bg-ink-3">
              <img
                src={assetImages.noLimits}
                alt={t("hero.imageAlt")}
                className="h-full w-full object-cover object-[36%_center]"
              />
            </div>
          </div>
          <Badge icon={assetImages.yogaBall} depth={40} className="left-0 top-[22%] bg-amber" />
          <Badge icon={assetImages.yogaMat} depth={-30} className="-right-2 bottom-[16%] bg-lilac lg:-right-3.5" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
