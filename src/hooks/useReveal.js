import { useEffect } from "react";

/**
 * Toggles `.in` on every `.reveal` element when it scrolls into view.
 * Re-runs whenever `key` changes, so language swaps re-trigger animations.
 */
export function useReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return undefined;

    // reset state so we re-animate when key (e.g. language) changes
    els.forEach((el) => el.classList.remove("in"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
