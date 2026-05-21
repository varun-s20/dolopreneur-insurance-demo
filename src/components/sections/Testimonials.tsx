"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { testimonials } from "@/content/home";
import { Reveal } from "@/components/motion/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const avatarColors = ["#C56A4A", "#6B8E5A"];

export function Testimonials() {
  return (
    <section
      id="customers"
      className="bg-[var(--color-bg)]"
      style={{
        paddingTop: "var(--space-default)",
        paddingBottom: "var(--space-tight)",
      }}
    >
      <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
        <Reveal>
          <h2 className="max-w-[20ch] text-[34px] leading-[1.08] sm:text-[44px] md:text-[52px]">
            Quiet software.{" "}
            <em className="text-[var(--color-brand-500)]">Loud outcomes.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-12 gap-x-8 gap-y-20">
          <QuoteCard
            quote={testimonials.quotes[0]}
            size="large"
            avatarColor={avatarColors[0]}
            sectionIndex={0}
            className="col-span-12 md:col-span-7"
          />
          <QuoteCard
            quote={testimonials.quotes[1]}
            size="small"
            avatarColor={avatarColors[1]}
            sectionIndex={1}
            className="col-span-12 md:col-span-5 md:col-start-8 md:mt-24"
          />
        </div>
      </div>
    </section>
  );
}

function QuoteCard({
  quote,
  size,
  avatarColor,
  sectionIndex,
  className,
}: {
  quote: (typeof testimonials.quotes)[number];
  size: "large" | "small";
  avatarColor: string;
  sectionIndex: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-12%" });

  // The second quote sits offset down on md+; nudge its reveal slightly further
  // to acknowledge that position. Both stay subtle.
  const enterY = size === "large" ? 24 : 32;
  const cardDelay = reduce ? 0 : sectionIndex * 0.08;

  const bodyClass =
    size === "large"
      ? "text-[26px] leading-[1.35] sm:text-[30px] sm:leading-[1.32]"
      : "text-[19px] leading-[1.5] sm:text-[20px]";
  const markSize = size === "large" ? 96 : 72;

  return (
    <motion.figure
      ref={ref}
      initial={{ opacity: 0, y: reduce ? 0 : enterY }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: reduce ? 0.1 : 0.6, delay: cardDelay, ease: EASE }}
      className={className}
    >
      {/* Quote mark — scales in from 0.85 → 1 + fades, sets the rhythm */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, scale: 0.85, y: reduce ? 0 : 6 }}
        animate={inView ? { opacity: 0.4, scale: 1, y: 0 } : undefined}
        transition={{
          duration: reduce ? 0.1 : 0.55,
          delay: reduce ? 0 : cardDelay + 0.05,
          ease: EASE,
        }}
        className="block leading-[0.5] text-[var(--color-brand-500)]"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: `${markSize}px`,
          transformOrigin: "left top",
        }}
      >
        &ldquo;
      </motion.span>

      {/* Body — fades up, lands after the quote mark settles */}
      <motion.blockquote
        initial={{ opacity: 0, y: reduce ? 0 : 10 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{
          duration: reduce ? 0.1 : 0.6,
          delay: reduce ? 0 : cardDelay + 0.2,
          ease: EASE,
        }}
        className={`mt-5 text-[var(--color-ink)] ${bodyClass}`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        {quote.body}
      </motion.blockquote>

      {/* Caption — last to land, quiet fade */}
      <motion.figcaption
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{
          duration: reduce ? 0.1 : 0.55,
          delay: reduce ? 0 : cardDelay + 0.4,
          ease: EASE,
        }}
        className={`flex items-center gap-3 ${size === "large" ? "mt-7" : "mt-6"}`}
      >
        <span
          className={`grid place-items-center rounded-full font-semibold text-[var(--color-bg)] ${
            size === "large" ? "h-10 w-10 text-[14px]" : "h-9 w-9 text-[13px]"
          }`}
          style={{ background: avatarColor }}
        >
          {quote.name
            .split(" ")
            .map((w) => w[0])
            .join("")}
        </span>
        <div>
          <p
            className={`font-semibold text-[var(--color-ink)] ${
              size === "large" ? "text-[14px]" : "text-[13.5px]"
            }`}
          >
            {quote.name}
          </p>
          <p
            className={`text-[var(--color-body)] ${
              size === "large" ? "text-[12.5px]" : "text-[12px]"
            }`}
          >
            {quote.role}
          </p>
        </div>
      </motion.figcaption>
    </motion.figure>
  );
}
