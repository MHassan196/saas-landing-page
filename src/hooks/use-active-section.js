import { useEffect, useState } from "react";

/**
 * Tracks which of the given section ids currently crosses the middle of the
 * viewport. Used by the navbar to highlight the active link.
 */
const useActiveSection = (ids) => {
  const [active, setActive] = useState(null);
  const key = ids.join("|");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const elements = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [key]);

  return active;
};

export default useActiveSection;
