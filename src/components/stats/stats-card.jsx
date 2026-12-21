import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
};

const StatsCard = ({ stat }) => (
  <div className="flex h-full flex-col py-10 md:px-10 md:py-14 md:first:pl-0 md:last:pr-0">
    <div
      className="mb-8 grid h-14 w-14 place-items-center rounded-2xl"
      style={{ backgroundColor: stat.tint }}
    >
      <img src={stat.icon} alt="" className="h-7 w-7" />
    </div>
    <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-ink sm:text-6xl">
      <Counter value={stat.value} suffix={stat.suffix} />
    </p>
    <h3 className="mt-3 text-lg font-semibold">{stat.title}</h3>
    <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-mute">{stat.description}</p>
  </div>
);

export default StatsCard;
