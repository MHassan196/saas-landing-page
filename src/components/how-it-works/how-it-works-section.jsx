import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import { assetImages } from "../../constants/assets";
import { gsap, Flip, ScrollTrigger, useGSAP, MOTION_OK, REDUCED, riseWords } from "../../lib/gsap";
import { SplitWords } from "../common/split-text";

const IMAGES = [assetImages.free2, assetImages.free3, assetImages.free1, assetImages.discover];
const COLORS = ["#FBBF24", "#C4A6FF", "#F4EFE6", "#A855F7"];
const STEP_SECONDS = 3.6;
// The demo starts in the "arrange" state, which is also the static view
const STATIC_STEP = 1;

const pad = (n) => String(n).padStart(2, "0");
const clock = (minutes) => `${pad(minutes)}:00`;

/**
 * A self-playing product demo. It loops through the three steps: exercises
 * pop into the library, swap places as the session is arranged, then one
 * expands to "present". Clicking a step jumps to it.
 */
const HowItWorksSection = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const goRef = useRef(null);
  const copy = t("howItWorks", { returnObjects: true });
  const total = copy.exercises.reduce((sum, e) => sum + e.minutes, 0);
  const share = (i) => (copy.exercises[i].minutes / total) * 100;

  useGSAP(
    () => {
      const q = gsap.utils.selector(ref);
      const cards = q(".hiw-card");
      const steps = q(".hiw-step");
      const fills = q(".hiw-fill");
      const tabs = q(".hiw-tab");
      const segs = q(".hiw-seg");
      const [pill] = q(".hiw-pill");
      const [time] = q(".hiw-time");
      const [progress] = q(".hiw-progress");
      const order = cards.map((_, i) => i);
      let timer = null;
      let current = STATIC_STEP;

      const applyOrder = () => order.forEach((card, slot) => (cards[card].style.order = slot));
      const setTab = (i, duration) => {
        tabs.forEach((tab, k) => (tab.dataset.on = k === i));
        gsap.to(pill, { x: tabs[i].offsetLeft - 4, width: tabs[i].offsetWidth, duration, ease: "power3.inOut" });
      };
      const countTo = (minutes, duration, delay = 0) => {
        const counter = { value: parseInt(time.textContent, 10) };
        gsap.to(counter, {
          value: minutes,
          duration,
          delay,
          ease: "power2.out",
          onUpdate: () => (time.textContent = clock(Math.round(counter.value))),
        });
      };

      // speed 1 animates, speed 0 jumps straight to the end state
      const phases = [
        (speed) => {
          gsap.to(progress, { opacity: 0, duration: 0.2 * speed });
          gsap.to(segs, { width: 0, duration: 0.4 * speed, ease: "power2.in" });
          countTo(0, 0.4 * speed);
          gsap
            .timeline()
            .to(cards, { opacity: 0, scale: 0.9, duration: 0.3 * speed })
            .add(() => {
              order.sort((a, b) => a - b);
              applyOrder();
              cards.forEach((card) => (card.dataset.big = false));
            })
            .fromTo(
              cards,
              { y: 40, scale: 0.7, opacity: 0, rotate: () => gsap.utils.random(-8, 8) },
              { y: 0, scale: 1, opacity: 1, rotate: 0, duration: 0.9 * speed, stagger: 0.15 * speed, ease: "back.out(1.6)" }
            );
        },
        (speed) => {
          const state = Flip.getState(cards);
          cards.forEach((card) => (card.dataset.big = false));
          [order[0], order[1]] = [order[1], order[0]];
          [order[2], order[3]] = [order[3], order[2]];
          applyOrder();
          Flip.from(state, { duration: 0.9 * speed, ease: "power3.inOut", stagger: 0.06 * speed });
          order.forEach((card, slot) => {
            gsap.to(segs[slot], { width: `${share(card)}%`, duration: 0.8 * speed, delay: (0.5 + slot * 0.12) * speed, ease: "power3.out" });
            gsap.set(segs[slot].firstChild, { backgroundColor: COLORS[card] });
          });
          countTo(total, 1.2 * speed, 0.5 * speed);
        },
        (speed) => {
          const first = cards[order[0]];
          const state = Flip.getState(first);
          first.dataset.big = true;
          Flip.from(state, { duration: speed, ease: "expo.inOut", absolute: true });
          gsap.to(progress, { opacity: 1, delay: 0.8 * speed, duration: 0.3 * speed });
          gsap.fromTo(progress.firstChild, { scaleX: 0 }, { scaleX: 1, delay: 0.8 * speed, duration: 2.6 * speed, ease: "none" });
        },
      ];

      const go = (i, { speed = 1, auto = true } = {}) => {
        timer?.kill();
        current = i;
        steps.forEach((step, k) => (step.dataset.on = k === i));
        gsap.set(fills, { scaleX: 0 });
        setTab(i, 0.5 * speed);
        phases[i](speed);
        if (!auto) return;
        gsap.fromTo(fills[i], { scaleX: 0 }, { scaleX: 1, duration: STEP_SECONDS, ease: "none" });
        timer = gsap.delayedCall(STEP_SECONDS, () => go((current + 1) % phases.length));
      };

      setTab(STATIC_STEP, 0);
      const mm = gsap.matchMedia();

      mm.add(REDUCED, () => {
        goRef.current = (i) => go(i, { speed: 0, auto: false });
      });

      mm.add(MOTION_OK, () => {
        riseWords(".split-word", ".hiw-heading");
        let started = false;
        goRef.current = (i) => go(i);
        ScrollTrigger.create({
          trigger: q(".hiw-app")[0],
          start: "top 75%",
          end: "bottom top",
          onEnter: () => {
            if (started) timer?.resume();
            else go(0);
            started = true;
          },
          onEnterBack: () => timer?.resume(),
          onLeave: () => timer?.pause(),
          onLeaveBack: () => timer?.pause(),
        });

        return () => {
          timer?.kill();
          gsap.killTweensOf([...cards, ...segs, ...fills, pill, progress, progress.firstChild]);
        };
      });

      return () => {
        cards.forEach((card) => {
          delete card.dataset.big;
          card.style.order = "";
        });
      };
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="bg-ink pb-section pt-[clamp(60px,8vw,110px)] text-cream">
      <div className="container-page grid items-center gap-[clamp(32px,5vw,64px)] lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-medium text-mute-dark">{copy.label}</p>
          <h2 className="hiw-heading heading-xl mt-3.5">
            <SplitWords text={copy.title} />
          </h2>
          <ol className="mt-9 grid gap-2.5">
            {copy.steps.map((step, i) => (
              <li key={step}>
                <button
                  type="button"
                  onClick={() => goRef.current?.(i)}
                  data-on={i === STATIC_STEP}
                  className="hiw-step group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-line-dark px-5 py-[18px] text-left text-mute-dark transition-colors duration-300 data-[on=true]:border-amber/40 data-[on=true]:bg-ink-2 data-[on=true]:text-cream"
                >
                  <b className="text-[13px] font-medium tabular-nums group-data-[on=true]:text-amber">{pad(i + 1)}</b>
                  {step}
                  <span aria-hidden="true" className="hiw-fill absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-amber" />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div aria-hidden="true" className="hiw-app relative rounded-[26px] border border-line-dark bg-[#19151C] p-5">
          <div className="mb-4 flex items-center justify-between text-[13px] text-mute-dark">
            <div className="relative flex gap-1 rounded-full bg-ink-4 p-1">
              <i className="hiw-pill absolute bottom-1 left-1 top-1 rounded-full bg-cream" />
              {copy.tabs.map((tab, i) => (
                <span
                  key={tab}
                  data-on={i === STATIC_STEP}
                  className="hiw-tab relative rounded-full px-3.5 py-[7px] text-[12.5px] transition-colors duration-300 data-[on=true]:text-ink"
                >
                  {tab}
                </span>
              ))}
            </div>
            <span className="hidden sm:inline">{copy.sessionName}</span>
          </div>

          <div className="grid min-h-[180px] grid-cols-2 gap-3 sm:min-h-[212px] sm:grid-cols-4">
            {copy.exercises.map((exercise, i) => (
              <div
                key={exercise.name}
                className="hiw-card group overflow-hidden rounded-[14px] bg-ink-3 data-[big=true]:absolute data-[big=true]:inset-x-5 data-[big=true]:bottom-5 data-[big=true]:top-[66px] data-[big=true]:z-10"
              >
                <img src={IMAGES[i]} alt="" className="h-[110px] w-full object-cover sm:h-[150px] group-data-[big=true]:h-full" />
                <div className="px-3 py-2.5 text-[12.5px] group-data-[big=true]:absolute group-data-[big=true]:bottom-8 group-data-[big=true]:left-4 group-data-[big=true]:rounded-xl group-data-[big=true]:bg-ink/85 group-data-[big=true]:px-4 group-data-[big=true]:py-3 group-data-[big=true]:text-base">
                  {exercise.name}
                  <small className="mt-0.5 block text-mute-dark">
                    {exercise.meta} · {exercise.minutes} {copy.minutesShort}
                  </small>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center rounded-[14px] bg-ink-4 p-3">
            <span className="flex flex-1">
              {copy.exercises.map((exercise, i) => (
                <span key={exercise.name} className="hiw-seg block pr-1.5" style={{ width: `${share(i)}%` }}>
                  <span className="block h-9 rounded-[9px]" style={{ backgroundColor: COLORS[i] }} />
                </span>
              ))}
            </span>
            <span className="hiw-time pl-2.5 text-[13px] tabular-nums text-mute-dark">{clock(total)}</span>
          </div>

          <div className="hiw-progress absolute inset-x-9 bottom-[26px] z-20 h-[3px] overflow-hidden rounded-full bg-cream/20 opacity-0">
            <i className="block h-full origin-left scale-x-0 bg-amber" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
