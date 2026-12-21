import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { assetIcons } from "../../../constants/assets";
import { urls } from "../../../constants/urls";

/**
 * Primary action: solid amber with the brand's arrow.
 */
function CtaButton({ label, href = urls.dijinx, onClick, size = "md", className = "" }) {
  const sizing = size === "sm" ? "px-4 py-2.5 text-sm" : "px-6 py-3.5 text-[15px] sm:text-base";

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-amber font-semibold text-[#3B1D06] transition-colors duration-200 hover:bg-brand-amberDeep ${sizing} ${className}`}
    >
      {label}
      <img
        src={assetIcons.arrowRight}
        alt=""
        className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
      />
    </motion.a>
  );
}

CtaButton.propTypes = {
  label: PropTypes.string.isRequired,
  href: PropTypes.string,
  onClick: PropTypes.func,
  size: PropTypes.oneOf(["sm", "md"]),
  className: PropTypes.string,
};

export default CtaButton;
