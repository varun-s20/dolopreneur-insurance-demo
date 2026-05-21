"use client";

import { Camera, Check, ArrowRight, Sparkles, Clock } from "lucide-react";
import { fileAndFollow } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function FileAndFollow() {
  return (
    <section
      className="bg-white"
      style={{
        paddingTop: "var(--space-tight)",
        paddingBottom: "var(--space-default)",
      }}
    >
      <div className="mx-auto grid max-w-[var(--w-default)] grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Text — 5 of 12 */}
        <Reveal className="lg:col-span-5">
          <h2 className="text-[34px] leading-[1.08] sm:text-[44px] md:text-[52px]">
            {fileAndFollow.headline.pre}{" "}
            <em className="text-[var(--color-brand-500)]">{fileAndFollow.headline.accent}</em>
          </h2>
          <p className="mt-5 max-w-[480px] text-[15.5px] leading-relaxed text-[var(--color-body)]">
            {fileAndFollow.body}
          </p>
          <ul className="mt-6 space-y-3">
            {fileAndFollow.checks.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[14.5px] text-[var(--color-ink)]">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--color-brand-50)] text-[var(--color-brand-500)]">
                  <Check size={12} strokeWidth={3} />
                </span>
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Button href={fileAndFollow.cta.href} icon={<ArrowRight size={16} />}>
              {fileAndFollow.cta.label}
            </Button>
          </div>
        </Reveal>

        {/* Mockup column — 7 of 12 */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative">
            {/* Photo card */}
            <div className="relative ml-auto w-[300px] sm:w-[340px]">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-gradient-to-br from-[#3D3128] to-[#1F1812] shadow-[var(--shadow-card)]">
                {/* Stylised photo of a bumper damage */}
                <svg viewBox="0 0 400 300" className="h-full w-full">
                  <defs>
                    <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#3D3128" />
                      <stop offset="1" stopColor="#1F1812" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="300" fill="url(#asphalt)" />
                  {/* Car bumper */}
                  <rect x="40" y="140" width="320" height="90" rx="14" fill="#C9B89E" />
                  <rect x="40" y="220" width="320" height="14" rx="6" fill="#1F1812" />
                  {/* Headlight */}
                  <ellipse cx="90" cy="170" rx="32" ry="18" fill="#FBF8F1" opacity="0.9" />
                  <ellipse cx="310" cy="170" rx="32" ry="18" fill="#FBF8F1" opacity="0.9" />
                  {/* Damage scratch */}
                  <path d="M150 175 q40 12 80 -6 q40 -10 60 8" stroke="#C56A4A" strokeWidth="3" fill="none" />
                  <path d="M160 185 l24 6 l-10 12" stroke="#FBF8F1" strokeWidth="2" fill="none" opacity="0.7" />
                </svg>
              </div>
              {/* Timestamp */}
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                <Camera size={11} /> Claim photo · Front bumper
              </div>
            </div>

            {/* "Lumen is reviewing" pill */}
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-500)] px-3 py-1.5 text-[12px] font-medium text-white shadow-[0_8px_22px_rgba(91,75,225,0.22)]">
              <Sparkles size={12} /> Lumen is reviewing…
            </div>

            {/* Timeline */}
            <div className="mt-5 max-w-[420px] rounded-2xl border border-[var(--color-border)] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-body)]">
                Status timeline
              </p>
              <ul className="mt-3 space-y-3">
                {fileAndFollow.timeline.map((step, i) => {
                  const done = i < fileAndFollow.timeline.length - 1;
                  return (
                    <li key={step.label} className="flex items-center gap-3">
                      <span
                        className={
                          "grid h-6 w-6 shrink-0 place-items-center rounded-full " +
                          (done
                            ? "bg-[var(--color-brand-500)] text-white"
                            : "border border-dashed border-[var(--color-brand-500)] text-[var(--color-brand-500)]")
                        }
                      >
                        {done ? <Check size={12} strokeWidth={3} /> : <Clock size={12} />}
                      </span>
                      <span className="flex-1 text-[13.5px] text-[var(--color-ink)]">{step.label}</span>
                      <span className="text-[12px] text-[var(--color-body)]">{step.time}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Floating "Today's claim" card */}
            <div className="absolute -right-2 top-32 hidden w-[160px] rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-[var(--shadow-float)] sm:block">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-500)]">
                {fileAndFollow.todayCard.label}
              </p>
              <p className="mt-1 text-[12px] leading-tight">
                <span className="text-[36px] font-semibold leading-none text-[var(--color-brand-500)]" style={{ fontFamily: "var(--font-display)" }}>
                  {fileAndFollow.todayCard.value}
                </span>
                <span className="ml-1 text-[var(--color-body)]">{fileAndFollow.todayCard.suffix}</span>
              </p>
              <button className="mt-2 w-full rounded-full border border-[var(--color-border)] py-1.5 text-[11px] font-medium text-[var(--color-ink)] hover:border-[var(--color-brand-500)] hover:text-[var(--color-brand-500)]">
                More details
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
