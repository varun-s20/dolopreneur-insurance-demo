"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import { pricing } from "@/content/home";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { PriceCounter } from "@/components/motion/PriceCounter";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Pricing() {
  return (
    <section
      id="pricing"
      className="bg-[var(--color-bg-soft)]"
      style={{
        paddingTop: "var(--space-loose)",
        paddingBottom: "var(--space-default)",
      }}
    >
      <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
        <Reveal>
          <div className="text-center">
            <SectionEyebrow align="center">{pricing.eyebrow}</SectionEyebrow>
            <h2 className="mx-auto mt-3 max-w-[640px] text-[34px] leading-[1.1] sm:text-[44px]">
              {pricing.headline}
            </h2>
            <p className="mx-auto mt-4 max-w-[520px] text-[15.5px] leading-relaxed text-[var(--color-body)]">
              {pricing.body}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {pricing.tiers.map((t, i) => (
            <PricingCard key={t.name} tier={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingCard({
  tier,
  index,
}: {
  tier: (typeof pricing.tiers)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [hovered, setHovered] = useState(false);

  // Stagger cards 100ms apart on entry.
  const baseDelay = reduce ? 0 : index * 0.1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: reduce ? 0.1 : 0.6, delay: baseDelay, ease: EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex h-full flex-col rounded-2xl border p-7",
        // Featured card gets a subtle lift after reveal lands.
        "transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        tier.featured
          ? "border-transparent bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)] text-[var(--color-bg)] shadow-[0_18px_40px_rgba(31,24,18,0.18)]"
          : "border-[var(--color-border)] bg-[var(--color-bg)] hover:border-[var(--color-brand-500)]/40 hover:shadow-[var(--shadow-card)]",
        // Subtle settle: featured card rises 3px once in view; hover bumps everyone 2px.
        inView && tier.featured && !reduce && "md:-translate-y-1",
        hovered && !reduce && "-translate-y-0.5",
      )}
    >
      {tier.featured && tier.badge && (
        <motion.span
          initial={{ opacity: 0, scale: 0.85 }}
          animate={inView ? { opacity: 1, scale: 1 } : undefined}
          transition={{
            duration: reduce ? 0.1 : 0.45,
            delay: reduce ? 0 : baseDelay + 0.35,
            ease: EASE,
          }}
          className="absolute right-5 top-5 rounded-full bg-[var(--color-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-brand-700)]"
        >
          {tier.badge}
        </motion.span>
      )}

      <header>
        <h3
          className={cn(
            "text-[22px] font-semibold",
            tier.featured ? "text-[var(--color-bg)]" : "text-[var(--color-ink)]",
          )}
        >
          {tier.name}
        </h3>
        <p
          className={cn(
            "mt-1 text-[13px]",
            tier.featured
              ? "text-[var(--color-bg)]/80"
              : "text-[var(--color-body)]",
          )}
        >
          {tier.audience}
        </p>
      </header>

      {/* Price block: counts up on entry */}
      <div className="mt-6 flex items-baseline gap-1">
        <PriceCounter
          value={tier.price}
          className={cn(
            "text-[44px] font-semibold leading-none tracking-tight",
            tier.featured ? "text-[var(--color-bg)]" : "text-[var(--color-ink)]",
          )}
          style={{ fontFamily: "var(--font-display)" }}
        />
        {tier.cadence && (
          <span
            className={cn(
              "text-[14px]",
              tier.featured
                ? "text-[var(--color-bg)]/75"
                : "text-[var(--color-body)]",
            )}
          >
            {tier.cadence}
          </span>
        )}
      </div>

      <ul
        className={cn(
          "mt-6 flex-1 space-y-3 border-t pt-6",
          tier.featured
            ? "border-[var(--color-bg)]/15"
            : "border-[var(--color-border)]",
        )}
      >
        {tier.features.map((f, fi) => (
          <motion.li
            key={f}
            initial={{ opacity: 0, x: reduce ? 0 : -6 }}
            animate={inView ? { opacity: 1, x: 0 } : undefined}
            transition={{
              duration: reduce ? 0.1 : 0.4,
              delay: reduce ? 0 : baseDelay + 0.25 + fi * 0.05,
              ease: EASE,
            }}
            className={cn(
              "flex items-start gap-2.5 text-[14px]",
              tier.featured ? "text-[var(--color-bg)]" : "text-[var(--color-ink)]",
            )}
          >
            <span
              className={cn(
                "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                tier.featured
                  ? "bg-[var(--color-bg)]/15 text-[var(--color-bg)]"
                  : "bg-[var(--color-brand-50)] text-[var(--color-brand-500)]",
              )}
            >
              <Check size={12} strokeWidth={3} />
            </span>
            {f}
          </motion.li>
        ))}
      </ul>

      <motion.a
        href="#quote"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{
          duration: reduce ? 0.1 : 0.5,
          delay: reduce ? 0 : baseDelay + 0.25 + tier.features.length * 0.05 + 0.1,
          ease: EASE,
        }}
        className={cn(
          "group/cta mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full text-[14px] font-medium transition-colors",
          tier.featured
            ? "bg-[var(--color-bg)] text-[var(--color-brand-700)] hover:bg-[var(--color-bg-lilac)]"
            : "border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-ink)] hover:border-[var(--color-brand-500)] hover:text-[var(--color-brand-500)]",
        )}
      >
        {tier.cta}
        <ArrowRight
          size={14}
          className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0.5"
        />
      </motion.a>
    </motion.div>
  );
}
