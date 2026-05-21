"use client";

import { useEffect, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

export function CoverageRing({ value = 92 }: { value?: number }) {
  const ref = useRef<SVGSVGElement | null>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const [shown, setShown] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setShown(value);
      return;
    }
    const start = performance.now();
    const duration = 1100;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out-quart
      const eased = 1 - Math.pow(1 - t, 4);
      setShown(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  const r = 28;
  const c = 2 * Math.PI * r;
  const dash = (shown / 100) * c;
  return (
    <div className="relative grid h-[88px] w-[88px] place-items-center">
      <svg ref={ref} width="88" height="88" viewBox="0 0 80 80" className="-rotate-90">
        <circle cx="40" cy="40" r={r} stroke="rgba(255,255,255,0.25)" strokeWidth="8" fill="none" />
        <circle
          cx="40"
          cy="40"
          r={r}
          stroke="white"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          className="ring-pulse"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-white">
        <span
          className="text-[18px] font-semibold tabular-nums tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {shown}%
        </span>
      </div>
    </div>
  );
}
