import { useLayoutEffect } from "react";
import { useReducedMotion } from "./useReducedMotion.js";

const SELECTORS = [
  ".hero-inner > div > .eyebrow",
  ".hero h1",
  ".hero .lede",
  ".hero .actions",
  ".hero .location",
  ".hero-aside",
  ".head",
  ".capability",
  ".case",
  ".card",
  ".note-row",
  ".page-top > *",
  ".job",
  ".about-columns > *",
  ".detail > .back",
  ".detail > .eyebrow",
  ".detail > h1",
  ".detail > .intro",
  ".detail > .meta",
  ".detail > h2",
  ".detail > p",
  ".detail > .flow",
  ".detail > .actions",
  ".detail > div:not(.meta):not(.flow):not(.actions):not(.note-list) > h2",
  ".detail > div:not(.meta):not(.flow):not(.actions):not(.note-list) > p",
].join(",");

/**
 * Progressive scroll/entrance animations.
 * DOM is never hidden when IntersectionObserver is unavailable or the user's
 * reduced-motion preference is enabled. Cleanup prevents stale observers and
 * hidden content when the active page or writing filter changes.
 */
export function usePageMotion(ref, routeKey, filterKey) {
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || reduced || !("IntersectionObserver" in window)) return;
    const targets = [...root.querySelectorAll(SELECTORS)];
    const listeners = new Map();
    const groups = new Map();
    const reveal = (el) => {
      observer.unobserve(el);
      el.classList.remove("motion-pending");
      el.dataset.motionSeen = "true";
      el.classList.add("motion-in");
      const clear = (event) => {
        if (event.target !== el) return;
        el.classList.remove("motion-in");
        el.removeEventListener("animationend", clear);
        listeners.delete(el);
      };
      listeners.set(el, clear);
      el.addEventListener("animationend", clear);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -18px 0px" },
    );
    targets.forEach((el) => {
      if (
        el.dataset.motionSeen === "true" ||
        el.closest(".motion-pending,.motion-in")
      )
        return;
      const index = groups.get(el.parentElement) || 0;
      groups.set(el.parentElement, index + 1);
      el.style.setProperty("--motion-delay", Math.min(index * 55, 165) + "ms");
      if (el.classList.contains("flow")) {
        [...el.children].forEach((child, i) =>
          child.style.setProperty("--flow-delay", i * 55 + "ms"),
        );
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) reveal(el);
      else if (rect.bottom >= 0) {
        el.classList.add("motion-pending");
        observer.observe(el);
      }
    });
    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        el.classList.remove("motion-pending", "motion-in");
        el.style.removeProperty("--motion-delay");
        if (listeners.has(el))
          el.removeEventListener("animationend", listeners.get(el));
      });
    };
  }, [ref, routeKey, filterKey, reduced]);
}
