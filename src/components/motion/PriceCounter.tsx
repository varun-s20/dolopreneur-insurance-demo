"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Counts up the numeric portion of a price string (e.g. "$19" → 0 → 19) when
 * scrolled into view. Non-numeric prices (e.g. "Contact us") render unchanged.
 */
export function PriceCounter({
  value,
  duration = 900,
  className,
  style,
}: {
  value: string;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-20%" });

  const numericMatch = value.match(/^(\D*)(\d+)(.*)$/);
  const prefix = numericMatch?.[1] ?? "";
  const target = numericMatch ? Number(numericMatch[2]) : null;
  const suffix = numericMatch?.[3] ?? "";

  const [shown, setShown] = useState<number | null>(
    target !== null ? (reduce ? target : 0) : null,
  );

  useEffect(() => {
    if (target === null) return;
    if (!inView) return;
    if (reduce) {
      setShown(target);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setShown(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration, reduce]);

  if (target === null) {
    return (
      <span ref={ref} className={className} style={style}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className} style={style}>
      <span className="num-tab">
        {prefix}
        {shown}
        {suffix}
      </span>
    </span>
  );
}
