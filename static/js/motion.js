// Motion is progressively enhanced: no hidden content without JavaScript or
// IntersectionObserver, and the user's reduced-motion preference is respected.
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let revealObserver = null;
let metricsObserver = null;
let activeCountFrames = new Map();
let themeTimer = null;

function finishMetric(strong) {
  const frame = activeCountFrames.get(strong);
  if (frame != null) cancelAnimationFrame(frame);
  activeCountFrames.delete(strong);
  if (strong.dataset.metricFinal)
    strong.textContent = strong.dataset.metricFinal;
}
function stopMotion() {
  if (revealObserver) revealObserver.disconnect();
  if (metricsObserver) metricsObserver.disconnect();
  document.querySelectorAll(".motion-pending,.motion-in").forEach((el) => {
    el.classList.remove("motion-pending", "motion-in");
    el.style.removeProperty("--motion-delay");
  });
  [...activeCountFrames.keys()].forEach(finishMetric);
}
function reveal(el) {
  if (revealObserver) revealObserver.unobserve(el);
  el.classList.remove("motion-pending");
  if (motionPreference.matches) return;
  el.classList.add("motion-in");
  // Remove the temporary animation state after completion. The CSS final state
  // matches the ordinary layout, so hover/focus effects remain independent.
  const clear = (e) => {
    if (e.target === el) {
      el.classList.remove("motion-in");
      el.removeEventListener("animationend", clear);
    }
  };
  el.addEventListener("animationend", clear);
}
function observeMotion(root) {
  if (motionPreference.matches || !("IntersectionObserver" in window) || !root)
    return;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) reveal(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -18px 0px" },
    );
  }
  // Animate independent items, not an entire long section nested around them.
  const selectors = [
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
  ];
  const targets = [...root.querySelectorAll(selectors.join(","))];
  const siblingCounts = new Map();
  targets.forEach((el) => {
    // Skip offscreen route content and items already completed.
    if (
      el.closest("[hidden]") ||
      el.classList.contains("motion-pending") ||
      el.classList.contains("motion-in") ||
      el.dataset.motionSeen === "true" ||
      el.closest(".motion-pending,.motion-in")
    )
      return;
    const count = siblingCounts.get(el.parentElement) || 0;
    siblingCounts.set(el.parentElement, count + 1);
    const delay = Math.min(count * 55, 165);
    el.style.setProperty("--motion-delay", delay + "ms");
    if (el.classList.contains("flow")) {
      [...el.children].forEach((step, i) =>
        step.style.setProperty("--flow-delay", i * 55 + "ms"),
      );
    }
    // Capture the visible position first: animate immediately above the fold;
    // otherwise reveal once as the reader scrolls to the content.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      el.dataset.motionSeen = "true";
      reveal(el);
    } else if (rect.bottom >= 0) {
      el.dataset.motionSeen = "true";
      el.classList.add("motion-pending");
      revealObserver.observe(el);
    }
  });
}
function setupMetrics(view) {
  if (
    motionPreference.matches ||
    !("IntersectionObserver" in window) ||
    view.dataset.view !== "home"
  )
    return;
  const panel = view.querySelector(".hero-aside");
  if (!panel || panel.dataset.metricsPlayed === "true") return;
  metricsObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      metricsObserver.disconnect();
      panel.dataset.metricsPlayed = "true";
      panel.querySelectorAll(".hero-stat strong").forEach((strong, i) => {
        const final = strong.textContent.trim();
        const parsed = final.match(/^(\D*)(\d+)(.*)$/);
        if (!parsed) return;
        const prefix = parsed[1],
          target = Number(parsed[2]),
          suffix = parsed[3];
        strong.dataset.metricFinal = final;
        // The adjacent screen-reader-only value is stable and never animated.
        strong.textContent = prefix + "0" + suffix;
        let start = null;
        const tick = (now) => {
          if (motionPreference.matches || view.hidden) {
            finishMetric(strong);
            return;
          }
          if (start === null) start = now;
          const elapsed = Math.max(0, now - start - i * 80);
          const t = Math.min(elapsed / 820, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          if (elapsed > 0)
            strong.textContent = prefix + Math.round(target * eased) + suffix;
          if (t < 1) activeCountFrames.set(strong, requestAnimationFrame(tick));
          else finishMetric(strong);
        };
        activeCountFrames.set(strong, requestAnimationFrame(tick));
      });
    },
    { threshold: 0.2 },
  );
  metricsObserver.observe(panel);
}
function preparePageMotion() {
  stopMotion();
  if (motionPreference.matches) return;
  const view = document.querySelector("[data-view]:not([hidden])");
  if (!view) return;
  view
    .querySelectorAll("[data-motion-seen]")
    .forEach((el) => delete el.dataset.motionSeen);
  observeMotion(view);
  setupMetrics(view);
}
function handleMotionPreference() {
  if (motionPreference.matches) stopMotion();
  else preparePageMotion();
}
if (motionPreference.addEventListener)
  motionPreference.addEventListener("change", handleMotionPreference);
else if (motionPreference.addListener)
  motionPreference.addListener(handleMotionPreference);
