"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { Shield, FileText, CheckCircle2, ArrowUpRight, Sparkles } from "lucide-react";
import { PremiumChart } from "./PremiumChart";
import { CoverageRing } from "./CoverageRing";

function useTimeGreeting() {
  // Stable initial value matches SSR; we update on mount so hydration is clean.
  const [greeting, setGreeting] = useState("Good morning");
  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 5 ? "Still up" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening");
  }, []);
  return greeting;
}

export function PhoneMockup() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const greeting = useTimeGreeting();

  // Idle parallax: 2deg max tilt that follows the cursor on desktop. Disabled on touch / reduced motion.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [2, -2]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-2, 2]), { stiffness: 120, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none)").matches) return;
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      mx.set(Math.max(-1, Math.min(1, dx)));
      my.set(Math.max(-1, Math.min(1, dy)));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my, reduce]);

  return (
    <motion.div
      ref={ref}
      className="relative mx-auto w-[280px] sm:w-[300px] [transform-style:preserve-3d] [perspective:900px]"
      style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
    >
      {/* Phone frame */}
      <div className="relative aspect-[9/19] rounded-[44px] border border-[#3D3128] bg-[#241B14] p-[6px] shadow-[0_30px_80px_rgba(31,24,18,0.20),0_8px_20px_rgba(31,24,18,0.10)]">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#241B14]" />
        <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-gradient-to-b from-[var(--color-bg-lilac)] to-white">
          {/* Status bar */}
          <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-medium text-[var(--color-ink)]/70">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="h-1 w-3 rounded-sm bg-[var(--color-ink)]/40" />
              <span className="h-1 w-3 rounded-sm bg-[var(--color-ink)]/60" />
              <span className="h-1 w-3 rounded-sm bg-[var(--color-ink)]" />
            </span>
          </div>

          {/* App header */}
          <div className="px-4 pt-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-500)]">
              Your coverage
            </p>
            <h4 className="mt-0.5 text-[15px] font-semibold leading-tight text-[var(--color-ink)]" style={{ fontFamily: "var(--font-display)" }}>
              {greeting}, Maya.
            </h4>
          </div>

          {/* Premium chart */}
          <div className="mt-3 px-4">
            <PremiumChart />
          </div>

          {/* Policy card */}
          <div className="mt-2 px-4">
            <div className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-white px-3 py-2.5">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--color-brand-50)] text-[var(--color-brand-500)]">
                  <Shield size={14} />
                </span>
                <div>
                  <p className="text-[11.5px] font-medium leading-tight text-[var(--color-ink)]">Auto · Active</p>
                  <p className="text-[9.5px] text-[var(--color-body)]">Renews 03/2027</p>
                </div>
              </div>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-mint)]" />
            </div>
          </div>

          {/* Claim status pill */}
          <div className="mt-2 px-4">
            <div className="flex items-center gap-2 rounded-xl bg-[var(--color-mint)]/15 px-3 py-2">
              <CheckCircle2 size={14} className="text-[var(--color-mint)]" />
              <p className="flex-1 text-[11px] font-medium text-[var(--color-ink)]">
                Claim #4821 · Approved
              </p>
              <ArrowUpRight size={12} className="text-[var(--color-ink)]/60" />
            </div>
          </div>

          {/* Coverage score */}
          <div className="mt-3 px-4">
            <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)] p-3 text-white">
              <CoverageRing value={92} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] opacity-80">Coverage score</p>
                <p className="mt-0.5 text-[12px] font-medium leading-tight">
                  You're well covered.
                  <br />
                  <span className="opacity-80">2 small gaps remain.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Bottom dock hint */}
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white via-white/80 to-transparent" />
          <div className="absolute bottom-3 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-[var(--color-ink)]/15" />
        </div>
      </div>

      {/* Floating card — top-right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, x: 20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 2.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-12 top-6 hidden w-[170px] rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-[var(--shadow-float)] sm:block"
      >
        <p className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-brand-500)]">
          <Sparkles size={11} /> Renewal window
        </p>
        <p className="mt-1 text-[12px] leading-tight text-[var(--color-ink)]">
          <span className="text-[22px] font-semibold leading-none" style={{ fontFamily: "var(--font-display)" }}>14</span>
          <span className="ml-1 text-[var(--color-body)]">days to compare carriers</span>
        </p>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[var(--color-bg-lilac)]">
          <div className="h-full w-1/3 rounded-full bg-[var(--color-brand-500)]" />
        </div>
      </motion.div>

      {/* Floating card — left */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, x: -20 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 2.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -left-16 top-32 hidden w-[160px] rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-[var(--shadow-float)] md:block"
      >
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--color-coral)]/15 text-[var(--color-coral)]">
            <FileText size={14} />
          </span>
          <p className="text-[11px] font-medium leading-tight text-[var(--color-ink)]">
            Policy summary <br />
            <span className="text-[var(--color-body)]">ready in 12s</span>
          </p>
        </div>
        <div className="mt-2 space-y-1">
          <div className="h-1 w-full rounded-full bg-[var(--color-bg-lilac)]">
            <div className="h-full w-4/5 rounded-full bg-[var(--color-brand-500)]" />
          </div>
          <div className="h-1 w-3/4 rounded-full bg-[var(--color-bg-lilac)]">
            <div className="h-full w-3/5 rounded-full bg-[var(--color-brand-500)]" />
          </div>
        </div>
      </motion.div>

      {/* Circular gradient badge — bottom-right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 2.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-2 -right-4 hidden h-24 w-24 rounded-full bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)] shadow-[0_18px_40px_rgba(91,75,225,0.35)] sm:grid sm:place-items-center"
      >
        <div className="text-center text-white">
          <p className="text-[10px] uppercase tracking-[0.12em] opacity-80">Saved</p>
          <p className="text-[20px] font-semibold leading-none" style={{ fontFamily: "var(--font-display)" }}>
            $1.2K
          </p>
          <p className="mt-0.5 text-[10px] opacity-80">this year</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
