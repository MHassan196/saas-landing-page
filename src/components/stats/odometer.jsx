import React from "react";

// Two runs of 0–9, so every digit can roll past a full cycle before it lands
const STRIP = [..."01234567890123456789"];

/**
 * A number drawn as columns of digit strips. The parent animates each
 * `.odometer-strip` to `data-digit`; screen readers get the plain number.
 */
const Odometer = ({ value, suffix }) => {
  const formatted = value.toLocaleString("en-US");

  return (
    <div className="flex items-start font-serif text-[clamp(64px,7.4vw,118px)] font-light leading-[1.2] tracking-[-0.05em]">
      <span className="sr-only">
        {formatted}
        {suffix}
      </span>
      <span aria-hidden="true" className="flex items-start">
        {[...formatted].map((char, i) =>
          /\d/.test(char) ? (
            // The hidden copy of the final digit sizes the column; the strip rolls over it
            <span key={i} className="relative inline-block h-[1.2em] [overflow-x:visible] [overflow-y:clip]">
              <span className="invisible">{char}</span>
              <span className="odometer-strip absolute inset-x-0 top-0 flex flex-col items-center" data-digit={char}>
                {STRIP.map((digit, k) => (
                  <span key={k} className="block h-[1.2em]">
                    {digit}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{char}</span>
          )
        )}
        <span className="odometer-suffix ml-[0.05em] mt-[0.2em] text-[0.42em] text-amber-deep">{suffix}</span>
      </span>
    </div>
  );
};

// yPercent that shows the strip's second copy of `digit` (each slot is 1/20)
export const odometerOffset = (digit) => -(Number(digit) + 10) * (100 / STRIP.length);

export default Odometer;
