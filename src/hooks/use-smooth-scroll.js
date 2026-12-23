import { useCallback } from "react";
import { useLenis } from "lenis/react";

/**
 * Returns a function that scrolls to a section by id. Uses Lenis when smooth
 * scrolling is on, and the browser's own scrolling when it is off.
 */
const useSmoothScroll = () => {
  const lenis = useLenis();

  return useCallback(
    (sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;
      if (lenis) lenis.scrollTo(element, { duration: 1.4 });
      else element.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [lenis]
  );
};

export default useSmoothScroll;
