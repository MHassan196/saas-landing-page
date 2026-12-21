import React from "react";
import Reveal from "./reveal";

const SectionHeading = ({ title, description, align = "center", className = "" }) => (
  <Reveal
    className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
  >
    <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.1] tracking-[-0.03em]">
      {title}
    </h2>
    {description && (
      <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
        {description}
      </p>
    )}
  </Reveal>
);

export default SectionHeading;
