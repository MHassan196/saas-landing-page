import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { assetIcons } from "../../../constants/assets";

/**
 * Secondary action: outlined, with the brand's play icon.
 * Pass `tone="dark"` when it sits on a dark surface.
 */
function SecondaryButton({ label, onClick, tone = "light", className = "" }) {
  const palette =
    tone === "dark"
      ? "border-white/25 bg-white/5 text-white hover:bg-white/10"
      : "border-line bg-white text-ink hover:border-ink/30";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-xl border px-6 py-3.5 text-[15px] font-semibold transition-colors duration-200 sm:text-base ${palette} ${className}`}
    >
      <span className="grid h-6 w-6 place-items-center rounded-full bg-white">
        <img src={assetIcons.play} alt="" className="h-5 w-5" />
      </span>
      {label}
    </motion.button>
  );
}

SecondaryButton.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  tone: PropTypes.oneOf(["light", "dark"]),
  className: PropTypes.string,
};

export default SecondaryButton;
