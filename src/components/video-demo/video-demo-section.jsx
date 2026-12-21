import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { assetImages, assetVideos } from "../../constants/assets";
import BrowserFrame from "../common/browser-frame";
import SectionHeading from "../common/section-heading";

const PlayGlyph = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.2-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
  </svg>
);

const SoundGlyph = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
);

const VideoDemo = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);

  // The frame settles to full size as it scrolls into view.
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 95%", "center 60%"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.92, 1]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const enableSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    video.play().catch(() => {});
    setSound(true);
  };

  return (
    <section id="demo" className="bg-sand px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={t("video.title")} description={t("video.description")} />

        <div ref={stageRef} className="mt-12 sm:mt-16">
          <motion.div
            style={{ scale }}
            className="mx-auto max-w-5xl origin-top"
          >
            <BrowserFrame url={t("video.url")}>
              <div className="relative aspect-video bg-ink">
                <video
                  ref={videoRef}
                  src={assetVideos.heroVideo}
                  poster={assetImages.tailored}
                  className="h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  controls={sound}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                />

                {!playing && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={t("video.play")}
                    className="absolute inset-0 grid place-items-center bg-ink/25 transition-colors hover:bg-ink/15"
                  >
                    <span className="grid h-20 w-20 place-items-center rounded-full bg-white text-ink shadow-xl transition-transform duration-300 hover:scale-105 sm:h-24 sm:w-24">
                      <PlayGlyph className="ml-1 h-8 w-8 sm:h-9 sm:w-9" />
                    </span>
                  </button>
                )}

                {playing && !sound && (
                  <button
                    type="button"
                    onClick={enableSound}
                    className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-lg bg-ink/75 px-3.5 py-2 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:bg-ink sm:bottom-5 sm:left-5"
                  >
                    <SoundGlyph />
                    {t("video.playWithSound")}
                  </button>
                )}
              </div>
            </BrowserFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoDemo;
