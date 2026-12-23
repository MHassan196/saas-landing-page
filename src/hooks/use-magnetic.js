import { gsap, useGSAP, MOTION_OK, FINE_POINTER } from "../lib/gsap";

/**
 * Pulls an element toward the cursor while the pointer is over it, then
 * springs it back on leave. Only runs for mouse users who allow motion.
 */
const useMagnetic = (ref, { enabled = true, strength = 0.3 } = {}) => {
  useGSAP(
    () => {
      const el = ref.current;
      if (!enabled || !el) return;

      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
        const move = (e) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * strength);
          yTo((e.clientY - r.top - r.height / 2) * strength);
        };
        const leave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("mousemove", move);
        el.addEventListener("mouseleave", leave);
        return () => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        };
      });
    },
    { dependencies: [enabled, strength] }
  );
};

export default useMagnetic;
