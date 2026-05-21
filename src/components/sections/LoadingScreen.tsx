"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const TOTAL_MS = 1700;
const EASE = [0.22, 1, 0.36, 1] as const;

const WORDMARK = "lumen·cover";
const TAGLINE = "Insurance, plainly stated.";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), TOTAL_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: reduce ? 0 : 10 }}
          transition={{ duration: reduce ? 0.1 : 0.35, ease: EASE }}
          className="fixed inset-0 z-[999] grid place-items-center overflow-hidden bg-[var(--color-bg-lilac)]"
          aria-hidden
        >
          {/* Paper grain matching the rest of the brand. */}
          <div className="noise" aria-hidden />

          {/* Warm horizon glow rises from below. Calm, single move. */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: reduce ? 0.4 : 1 }}
            transition={{ duration: reduce ? 0.1 : 0.9, ease: EASE }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%]"
            style={{
              background:
                "radial-gradient(ellipse 70% 70% at 50% 100%, rgba(197,106,74,0.18), transparent 70%)",
            }}
          />

          {/* Faint top fade so the mark sits on a stage, not the void. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--color-bg-lilac)] to-transparent"
          />

          <div className="relative flex flex-col items-center gap-6">
            {/* Sunrise mark: horizon draws first, then arc crests over it. */}
            <svg width="44" height="30" viewBox="0 0 32 22" aria-hidden>
              {/* Horizon */}
              <motion.line
                x1="1"
                y1="20"
                x2="31"
                y2="20"
                stroke="var(--color-brand-500)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: reduce ? 0.1 : 0.5,
                  delay: reduce ? 0 : 0.05,
                  ease: EASE,
                }}
              />
              {/* Sun arc */}
              <motion.path
                d="M4 16 A 12 12 0 0 1 28 16"
                stroke="var(--color-brand-500)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: reduce ? 0.1 : 0.7,
                  delay: reduce ? 0 : 0.35,
                  ease: EASE,
                }}
              />
            </svg>

            {/* Wordmark: each letter focuses in via the variable opsz axis. */}
            <h1
              className="text-[44px] leading-none sm:text-[56px]"
              style={{
                fontFamily: "var(--font-display)",
                fontVariationSettings: '"opsz" 96, "wght" 500, "wdth" 100',
                letterSpacing: "-0.035em",
              }}
            >
              {WORDMARK.split("").map((ch, i) => {
                const isLumen = i < 5;
                const isDot = ch === "·";
                return (
                  <span
                    key={`${ch}-${i}`}
                    className={reduce ? "" : "loader-letter"}
                    style={{
                      animationDelay: reduce ? "0ms" : `${250 + i * 45}ms`,
                      color: isDot
                        ? "var(--color-body)"
                        : isLumen
                          ? "var(--color-brand-500)"
                          : "var(--color-ink)",
                    }}
                  >
                    {ch === " " ? " " : ch}
                  </span>
                );
              })}
            </h1>

            {/* Thin terracotta rule draws under the wordmark. */}
            <motion.span
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduce ? 0.1 : 0.5,
                delay: reduce ? 0 : 0.75,
                ease: EASE,
              }}
              className="block h-[2px] w-12 origin-left rounded-full bg-[var(--color-brand-500)]"
            />

            {/* Tagline: small caps, fades in last. */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: reduce ? 0.1 : 0.5,
                delay: reduce ? 0 : 0.95,
                ease: EASE,
              }}
              className="text-[11px] font-medium uppercase tracking-[0.32em] text-[var(--color-body)]"
            >
              {TAGLINE}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
