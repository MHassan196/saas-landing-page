import React from "react";
import { motion } from "framer-motion";

export const ease = [0.22, 0.61, 0.36, 1];

/**
 * Fades and lifts its children into place once they scroll into view.
 */
const Reveal = ({
  children,
  delay = 0,
  y = 24,
  amount = 0.2,
  className = "",
  ...rest
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount }}
    transition={{ duration: 0.7, delay, ease }}
    {...rest}
  >
    {children}
  </motion.div>
);

export default Reveal;
