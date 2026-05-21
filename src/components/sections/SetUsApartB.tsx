"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, MessageCircle, FileText, Sparkles } from "lucide-react";
import { sectionB } from "@/content/home";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/motion/Reveal";

export function SetUsApartB() {
  const [active, setActive] = useState(sectionB.tabs[0].id);
  const tab = sectionB.tabs.find((t) => t.id === active)!;

  return (
    <section
      id="how-it-works"
      className="bg-[var(--color-bg-soft)]"
      style={{
        paddingTop: "var(--space-default)",
        paddingBottom: "var(--space-default)",
      }}
    >
      <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
        <Reveal>
          <div className="text-center">
            <h2 className="mx-auto max-w-[780px] text-[34px] leading-[1.08] sm:text-[44px] md:text-[52px]">
              {sectionB.headline.pre} <br className="hidden sm:block" />
              <em className="text-[var(--color-brand-500)]">{sectionB.headline.accent}</em>
            </h2>
            <p className="mx-auto mt-5 max-w-[58ch] text-[15.5px] leading-relaxed text-[var(--color-body)]">
              {sectionB.body}
            </p>
          </div>
        </Reveal>

        {/* Chips */}
        <Reveal delay={0.1}>
          <div className="mt-9 flex justify-center overflow-x-auto">
            <div
              role="tablist"
              aria-label="Coverage views"
              onKeyDown={(e) => {
                const ids = sectionB.tabs.map((t) => t.id);
                const idx = ids.indexOf(active);
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setActive(ids[(idx + 1) % ids.length]);
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setActive(ids[(idx - 1 + ids.length) % ids.length]);
                }
              }}
              className="flex gap-1 rounded-full border border-[var(--color-border)] bg-white p-1 shadow-[var(--shadow-pill)]"
            >
              {sectionB.tabs.map((t) => (
                <Chip
                  key={t.id}
                  active={active === t.id}
                  onClick={() => setActive(t.id)}
                  icon={
                    t.id === "summary" ? (
                      <FileText size={14} />
                    ) : t.id === "gaps" ? (
                      <Sparkles size={14} />
                    ) : (
                      <MessageCircle size={14} />
                    )
                  }
                >
                  {t.label}
                </Chip>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Visual */}
        <Reveal delay={0.15}>
          <div className="relative mx-auto mt-12 aspect-[16/8] max-w-[1100px] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-white via-[var(--color-bg-lilac)] to-[var(--color-bg-soft)]">
            {/* Backdrop illustration: workspace */}
            <svg
              aria-hidden
              viewBox="0 0 1100 550"
              className="absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="window" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FBF8F1" />
                  <stop offset="1" stopColor="#EDE5D2" />
                </linearGradient>
              </defs>
              {/* Wall and window */}
              <rect width="1100" height="550" fill="url(#window)" />
              <rect x="120" y="40" width="500" height="290" rx="10" fill="#FBF8F1" stroke="#D9CFBE" strokeWidth="1.5" />
              <line x1="370" y1="40" x2="370" y2="330" stroke="#D9CFBE" strokeWidth="1.5" />
              <line x1="120" y1="185" x2="620" y2="185" stroke="#D9CFBE" strokeWidth="1.5" />
              {/* Desk */}
              <rect x="0" y="430" width="1100" height="120" fill="#D9C9B0" />
              {/* Laptop */}
              <rect x="380" y="300" width="320" height="180" rx="10" fill="#1F1812" />
              <rect x="392" y="312" width="296" height="156" rx="4" fill="#FBF8F1" />
              <rect x="408" y="328" width="80" height="10" rx="2" fill="#C56A4A" />
              <rect x="408" y="346" width="200" height="6" rx="2" fill="#D9CFBE" />
              <rect x="408" y="358" width="180" height="6" rx="2" fill="#D9CFBE" />
              <rect x="408" y="378" width="60" height="22" rx="4" fill="#C56A4A" />
              {/* Person silhouette (abstract, warm beige) */}
              <ellipse cx="540" cy="245" rx="60" ry="65" fill="#B8856B" opacity="0.55" />
              <rect x="475" y="290" width="130" height="120" rx="40" fill="#B8856B" opacity="0.55" />
              {/* Plant on right */}
              <rect x="950" y="395" width="50" height="40" rx="4" fill="#6B8E5A" opacity="0.25" />
              <path d="M975 395 q-18 -50 -10 -75 M975 395 q22 -38 12 -68 M975 395 q0 -60 8 -78" stroke="#6B8E5A" strokeWidth="3" fill="none" opacity="0.7" />
            </svg>

            {/* Floating left card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`left-${tab.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="absolute left-4 top-1/2 w-[280px] -translate-y-1/2 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-float)] sm:left-8 sm:w-[320px]"
              >
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--color-brand-500)]">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--color-brand-50)]">
                    <Sparkles size={11} />
                  </span>
                  Lumen reviewer
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--color-ink)]">
                  {tab.chatLeft}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Floating right card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`right-${tab.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="absolute right-4 top-8 w-[240px] rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-float)] sm:right-8 sm:w-[280px]"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-body)]">
                  Coverage included
                </p>
                <ul className="mt-3 space-y-2">
                  {tab.checks.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-[13.5px] text-[var(--color-ink)]">
                      <Check size={14} className="text-[var(--color-mint)]" /> {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border)] pt-3">
                  <div className="flex -space-x-2">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="grid h-6 w-6 place-items-center rounded-full border-2 border-white text-[10px] font-medium text-white"
                        style={{
                          background: ["#C56A4A", "#D9A24A", "#6B8E5A"][i],
                        }}
                      >
                        {["M", "D", "L"][i]}
                      </span>
                    ))}
                  </div>
                  <span className="rounded-full bg-[var(--color-bg-lilac)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-brand-500)]">
                    {tab.extra}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
