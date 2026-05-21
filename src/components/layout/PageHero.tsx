"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { FocusHeading } from "@/components/ui/FocusHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Consistent hero block for every internal page.
 * Eyebrow + FocusHeading + body + optional CTA slot.
 * Centered, max-width prose, generous bottom padding before content begins.
 */
export function PageHero({
  eyebrow,
  pre,
  accent,
  body,
  children,
}: {
  eyebrow?: string;
  pre: string;
  accent?: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] pb-20 pt-12 sm:pt-16">
      <div className="noise" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[360px] max-w-[900px]"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(197,106,74,0.10), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: EASE }}
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-500)]"
          >
            {eyebrow}
          </motion.p>
        )}
        <FocusHeading
          pre={pre}
          accent={accent}
          underline
          className="mt-5 max-w-[18ch] text-[40px] leading-[1.0] tracking-[-0.035em] text-[var(--color-ink)] sm:text-[64px] lg:text-[80px]"
          style={{
            fontFamily: "var(--font-display)",
            fontVariationSettings: '"opsz" 96, "wght" 500, "wdth" 100',
          }}
          baseDelay={0.15}
        />
        {body && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.85, ease: EASE }}
            className="mt-7 max-w-[58ch] text-[16px] leading-relaxed text-[var(--color-body)]"
          >
            {body}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.05, ease: EASE }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
