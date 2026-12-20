import { useEffect, useRef, useState } from "react";
import { METRICS } from "../data/profile.js";
import { useReducedMotion } from "../hooks/useReducedMotion.js";

function AnimatedMetric({ metric, index, active, reduced }) {
  const [shown, setShown] = useState(metric.value);
  useEffect(() => {
    if (!active || reduced) {
      setShown(metric.value);
      return;
    }
    const parsed = metric.value.match(/^(\D*)(\d+)(.*)$/);
    if (!parsed) return;
    const [, prefix, number, suffix] = parsed;
    let frame;
    let start = null;
    setShown(prefix + "0" + suffix);
    function tick(now) {
      if (start === null) start = now;
      const t = Math.min(Math.max(0, now - start - index * 80) / 820, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(
        t === 1
          ? metric.value
          : prefix + Math.round(Number(number) * eased) + suffix,
      );
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduced, metric.value, index]);

  return (
    <div className="hero-stat">
      <strong className="metric-value" aria-hidden="true">
        {shown}
      </strong>
      <span className="motion-sr-only">{metric.value}</span>
      <span className="metric-label">{metric.label}</span>
    </div>
  );
}

export function ImpactPanel() {
  const panel = useRef(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (
      reduced ||
      active ||
      !("IntersectionObserver" in window) ||
      !panel.current
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(panel.current);
    return () => observer.disconnect();
  }, [active, reduced]);

  return (
    <aside className="hero-aside" ref={panel} aria-label="Career highlights">
      <h2>Impact at work</h2>
      <div className="metric-grid">
        {METRICS.map((metric, index) => (
          <AnimatedMetric
            key={metric.label}
            metric={metric}
            index={index}
            active={active}
            reduced={reduced}
          />
        ))}
      </div>
      <div className="impact-caption">
        <span>Verkada · UT Dallas</span>
        <a href="#work">See the work →</a>
      </div>
    </aside>
  );
}
