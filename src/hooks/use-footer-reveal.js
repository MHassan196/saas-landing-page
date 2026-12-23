import { useEffect, useState } from "react";
import { ScrollTrigger, DESKTOP } from "../lib/gsap";

/**
 * Decides whether the footer sits fixed underneath the page, so the content
 * slides up off it. When it does, the content gets a bottom margin as tall
 * as the footer, which leaves room to scroll the footer into view. Only on
 * desktop, and only when the whole footer fits on screen.
 */
const useFooterReveal = (contentRef, footerRef) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const content = contentRef.current;
    const footer = footerRef.current;

    const apply = () => {
      const desktop = Boolean(window.matchMedia?.(DESKTOP).matches);
      const reveal = desktop && footer.offsetHeight <= window.innerHeight;
      setRevealed(reveal);
      content.style.marginBottom = reveal ? `${footer.offsetHeight}px` : "";
      ScrollTrigger.refresh();
    };

    const observer = new ResizeObserver(apply);
    observer.observe(footer);
    window.addEventListener("resize", apply);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", apply);
      content.style.marginBottom = "";
    };
  }, [contentRef, footerRef]);

  return revealed;
};

export default useFooterReveal;
