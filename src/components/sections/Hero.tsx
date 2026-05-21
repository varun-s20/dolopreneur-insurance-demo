"use client";

import { motion } from "motion/react";
import { Star, Play, ArrowRight, ShieldCheck, Activity, ArrowDownRight } from "lucide-react";
import { hero } from "@/content/home";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Magnet } from "@/components/ui/Magnet";
import { WordStagger } from "@/components/motion/WordStagger";
import { PhoneMockup } from "@/components/mockups/PhoneMockup";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[var(--color-bg-soft)] pt-[110px] sm:pt-[130px]"
      style={{ paddingBottom: "var(--space-loose)" }}
    >
      {/* Background atmosphere */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.25 }}
        className="column-guides"
        aria-hidden
      />
      <div className="noise" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[520px] max-w-[1100px] rounded-b-[40%]"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(197,106,74,0.12), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
        {/* Badge — centered */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55, ease: EASE }}
          className="flex justify-center"
        >
          <Badge icon={<Star size={12} fill="currentColor" />}>{hero.badge}</Badge>
        </motion.div>

        {/* Headline — centered, dominant */}
        <h1
          className="mx-auto mt-7 max-w-[18ch] text-center text-[44px] leading-[0.98] tracking-[-0.035em] sm:text-[64px] lg:text-[88px] xl:text-[104px]"
          style={{ fontVariationSettings: '"opsz" 96, "wght" 500, "wdth" 100' }}
        >
          <WordStagger text={hero.headline.pre} delay={0.75} />{" "}
          <span className="inline-block">
            <WordStagger text={hero.headline.accent} delay={0.95} accent />
          </span>
        </h1>

        {/* Body + CTAs — centered below headline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.55, ease: EASE }}
          className="mx-auto mt-8 flex max-w-[42ch] flex-col items-center gap-6 text-center"
        >
          <p className="text-[16px] leading-relaxed text-[var(--color-body)]">
            {hero.leftBlock.body}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Magnet>
              <Button href={hero.leftBlock.primary.href} icon={<ArrowRight size={16} />}>
                {hero.leftBlock.primary.label}
              </Button>
            </Magnet>
            <Button
              href={hero.leftBlock.secondary.href}
              variant="ghost"
              icon={
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--color-brand-50)] text-[var(--color-brand-500)]">
                  <Play size={10} fill="currentColor" />
                </span>
              }
            >
              {hero.leftBlock.secondary.label}
            </Button>
          </div>
        </motion.div>

        {/* Phone — centered, prominent. No rotation. */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.9, ease: EASE }}
          className="relative z-10 mt-14 flex justify-center"
          role="img"
          aria-label="Lumen Cover mobile app showing policies, coverage score, and claim status."
        >
          <PhoneMockup />
        </motion.div>

        {/* Feature pair — centered eyebrow, 2-col features below the phone */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 2.4, ease: EASE }}
          className="mx-auto mt-20 max-w-[760px]"
        >
          <p className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-500)]">
            <ArrowDownRight size={14} /> What you get
          </p>
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {hero.rightBlock.map((item, i) => (
              <div key={item.title} className="flex gap-4 text-left">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-brand-500)]">
                  {i === 0 ? <ShieldCheck size={18} /> : <Activity size={18} />}
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-[var(--color-ink)]">{item.title}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-body)]">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust row — centered, closer to its parent than the next section */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.7, ease: EASE }}
          className="mt-20 flex flex-col items-center gap-5 border-t border-[var(--color-border)] pt-10"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-body)]">
            {hero.trustNote}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 opacity-70">
            {hero.trustLogos.map((name) => (
              <span
                key={name}
                className="text-[15px] font-medium tracking-tight text-[var(--color-ink)]/75 transition-opacity hover:opacity-100"
                style={{ fontVariationSettings: '"opsz" 24, "wght" 600, "wdth" 100' }}
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
