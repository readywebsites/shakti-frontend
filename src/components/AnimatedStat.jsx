import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Smoothly animates verified numerical milestones when entering viewport,
 * rendering exact final values immediately when prefers-reduced-motion is enabled.
 */
export default function AnimatedStat({ value, className = '' }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  const match = String(value || '').match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  const prefix = match ? match[1] : '';
  const numTarget = match ? parseFloat(match[2]) : NaN;
  const suffix = match ? match[3] : '';
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;

  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (prefersReduced || Number.isNaN(numTarget)) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [prefersReduced, numTarget]);

  useEffect(() => {
    if (!started || prefersReduced || Number.isNaN(numTarget)) return undefined;
    let rafId;
    const duration = 1250;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = numTarget * eased;
      const formatted = decimals > 0 ? cur.toFixed(decimals) : Math.round(cur).toString();
      setDisplay(`${prefix}${formatted}${suffix}`);
      if (p < 1) rafId = requestAnimationFrame(step);
      else setDisplay(value);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, prefersReduced, numTarget, prefix, suffix, decimals, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefersReduced || !match ? value : display}
    </span>
  );
}
