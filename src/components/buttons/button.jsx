import React, { useRef } from "react";
import useMagnetic from "../../hooks/use-magnetic";

const VARIANTS = {
  amber: "bg-amber text-ink hover:bg-amber-soft",
  ink: "bg-ink text-cream",
  // Outline buttons for dark and light backgrounds
  outlineLight: "border border-cream/30 text-cream hover:bg-cream hover:text-ink",
  outlineDark: "border border-line-light text-ink hover:bg-ink hover:text-cream",
};

const ARROWS = {
  amber: "bg-ink text-amber",
  ink: "bg-amber text-ink",
};

const SIZES = {
  sm: "px-[18px] py-[11px] text-sm",
  md: "px-6 py-[15px] text-[15px]",
  lg: "px-[30px] py-5 text-base",
};

/**
 * Pill button with a rolling label. Renders a link when given `href`
 * (opens in a new tab) and a button otherwise.
 */
const Button = ({
  label,
  href,
  onClick,
  type = "button",
  variant = "amber",
  size = "md",
  arrow = false,
  magnetic = false,
  className = "",
}) => {
  const ref = useRef(null);
  useMagnetic(ref, { enabled: magnetic });

  const classes = `group relative inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-medium leading-none transition-colors duration-300 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  const content = (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="btn-roll">
        <span data-text={label}>{label}</span>
      </span>
      {arrow && (
        <span
          aria-hidden="true"
          className={`-mr-2.5 grid h-7 w-7 place-items-center rounded-full transition-transform duration-500 ease-swift group-hover:-rotate-45 ${ARROWS[variant]}`}
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
};

export default Button;
