import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { assetImages, assetVideos } from "../../constants/assets";
import useMagnetic from "../../hooks/use-magnetic";
import { gsap, useGSAP, MOTION_OK, EASE_OUT, riseWords } from "../../lib/gsap";
import { SplitWords } from "../common/split-text";

/**
 * Product video that grows from an inset card to full width as it scrolls
 * into view. The round button restarts it with sound.
 */
const VideoDemo = () => {
  const { t } = useTranslation();
  const ref = useRef(null);
  const videoRef = useRef(null);
  const playRef = useRef(null);
  const [muted, setMuted] = useState(true);
  useMagnetic(playRef, { strength: 0.45 });

  const toggleSound = () => {
    const video = videoRef.current;
    if (!muted) {
      video.muted = true;
      setMuted(true);
      return;
    }
    video.muted = false;
    video.currentTime = 0;
    setMuted(false);
    video.play().catch(() => {
      // The browser refused playback with sound, so go back to silent autoplay
      video.muted = true;
      setMuted(true);
    });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        riseWords(".split-word", ".video-heading");
        gsap.from(".video-description", {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: EASE_OUT,
          scrollTrigger: { trigger: ".video-heading", start: "top 80%" },
        });

        const grow = { trigger: ".video-frame", start: "top 95%", end: "center 55%", scrub: true };
        gsap.fromTo(
          ".video-frame",
          { clipPath: "inset(14% 18% 14% 18% round 48px)" },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: grow }
        );
        gsap.fromTo("video", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { ...grow } });
      });
    },
    { scope: ref }
  );

  return (
    <section id="demo" ref={ref} className="bg-cream pb-section">
      <div className="container-page">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h2 className="video-heading heading-xl">
            <SplitWords text={t("video.title")} />
          </h2>
          <p className="video-description max-w-[420px] text-base leading-[1.6] text-mute-light">
            {t("video.description")}
          </p>
        </div>

        <div className="video-frame relative h-[clamp(260px,56vw,780px)] overflow-hidden rounded-[28px] bg-ink lg:h-[min(82svh,780px)]">
          <video
            ref={videoRef}
            src={assetVideos.heroVideo}
            poster={assetImages.discover}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
          <span className="absolute bottom-[clamp(20px,4vw,48px)] left-[clamp(20px,4vw,48px)] rounded-full bg-ink/75 px-4 py-2 text-sm text-cream">
            {t("video.url")}
          </span>
          <button
            ref={playRef}
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            className="absolute bottom-[clamp(20px,4vw,44px)] right-[clamp(20px,4vw,48px)] grid h-[clamp(88px,10vw,132px)] w-[clamp(88px,10vw,132px)] place-items-center rounded-full bg-amber text-center text-[13px] font-semibold leading-tight text-ink"
          >
            <span>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="mx-auto mb-1.5 h-5 w-5">
                {muted ? <path d="M7 4v16l13-8z" /> : <path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" />}
              </svg>
              <span className="block max-w-[80px]">{muted ? t("video.playWithSound") : t("video.mute")}</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoDemo;
