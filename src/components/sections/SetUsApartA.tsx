"use client";

import { Salad, Briefcase, FileSignature, Building2, MessagesSquare } from "lucide-react";
import { sectionA } from "@/content/home";
import { Reveal } from "@/components/motion/Reveal";

const integrationIcons = [
  { label: "Salesforce", node: <Briefcase size={18} /> },
  { label: "HubSpot", node: <MessagesSquare size={18} /> },
  { label: "QuickBooks", node: <Building2 size={18} /> },
  { label: "DocuSign", node: <FileSignature size={18} /> },
  { label: "Slack", node: <Salad size={18} /> },
];

export function SetUsApartA() {
  return (
    <section
      id="coverage"
      className="bg-white"
      style={{
        paddingTop: "var(--space-tight)",
        paddingBottom: "var(--space-default)",
      }}
    >
      <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
        {/* Headline pair: left text takes 7 cols; right column is intentionally empty for asymmetric breathing room. */}
        <Reveal>
          <div className="grid grid-cols-12 gap-x-8">
            <div className="col-span-12 md:col-span-8">
              <h2 className="text-[34px] leading-[1.08] sm:text-[44px] md:text-[52px]">
                {sectionA.headline.pre}{" "}
                <em className="text-[var(--color-brand-500)]">{sectionA.headline.accent}</em>
              </h2>
              <p className="mt-5 max-w-[58ch] text-[15.5px] leading-relaxed text-[var(--color-body)]">
                {sectionA.body}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric 12-col grid: image cell wide-tall on the left, two stacked half-height cells on the right. */}
        <div className="mt-14 grid grid-cols-12 gap-5">
          {/* Image cell — spans 7 cols, full height */}
          <Reveal delay={0.05} className="col-span-12 lg:col-span-7">
            <div className="relative h-[320px] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-lilac)] lg:h-full lg:min-h-[440px]">
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.85]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 25%, rgba(91,75,225,0.18), transparent 55%), radial-gradient(circle at 75% 80%, rgba(245,185,69,0.16), transparent 55%)",
                }}
              />
              {/* Stylised desk illustration */}
              <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice" className="relative h-full w-full">
                <defs>
                  <linearGradient id="paperA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FBF8F1" />
                    <stop offset="1" stopColor="#EDE5D2" />
                  </linearGradient>
                </defs>
                {/* Desk surface */}
                <rect x="0" y="320" width="640" height="120" fill="#D9C9B0" />
                {/* Window/wall */}
                <rect x="40" y="40" width="280" height="180" rx="8" fill="#FBF8F1" stroke="#D9CFBE" />
                <line x1="180" y1="40" x2="180" y2="220" stroke="#D9CFBE" />
                <line x1="40" y1="130" x2="320" y2="130" stroke="#D9CFBE" />
                {/* Open laptop */}
                <rect x="200" y="200" width="320" height="180" rx="10" fill="#1F1812" />
                <rect x="210" y="210" width="300" height="156" rx="4" fill="url(#paperA)" />
                <rect x="226" y="226" width="80" height="10" rx="2" fill="#C56A4A" />
                <rect x="226" y="244" width="180" height="6" rx="2" fill="#6B5C50" opacity="0.4" />
                <rect x="226" y="256" width="160" height="6" rx="2" fill="#6B5C50" opacity="0.4" />
                <rect x="226" y="268" width="200" height="6" rx="2" fill="#6B5C50" opacity="0.4" />
                <rect x="226" y="290" width="56" height="22" rx="4" fill="#C56A4A" />
                {/* Coffee cup */}
                <ellipse cx="555" cy="350" rx="20" ry="6" fill="#983E1F" opacity="0.2" />
                <rect x="535" y="310" width="40" height="42" rx="4" fill="#B8503A" />
                <path d="M575 318 q14 6 0 20" stroke="#B8503A" strokeWidth="4" fill="none" strokeLinecap="round" />
                {/* Plant */}
                <rect x="60" y="290" width="44" height="44" rx="4" fill="#6B8E5A" opacity="0.3" />
                <path d="M82 290 q-18 -50 -10 -75 M82 290 q22 -38 12 -68 M82 290 q0 -60 8 -78" stroke="#6B8E5A" strokeWidth="3" fill="none" strokeLinecap="round" />
                {/* Paper stack */}
                <rect x="80" y="380" width="110" height="10" rx="1" fill="#FBF8F1" stroke="#D9CFBE" />
                <rect x="74" y="370" width="110" height="10" rx="1" fill="#FBF8F1" stroke="#D9CFBE" />
              </svg>
              <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/60 bg-white/90 px-4 py-3 backdrop-blur">
                <p className="text-[13px] font-medium leading-snug text-[var(--color-ink)]">
                  Built for the way your day actually works.
                </p>
                <p className="mt-0.5 text-[12px] text-[var(--color-body)]">
                  Reviewed during morning coffee, not a quarterly off-site.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right column: two stacked cells spanning 5 cols total */}
          <div className="col-span-12 lg:col-span-5 grid grid-cols-1 gap-5">
            {/* Integration cell */}
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-lilac)] p-7">
                <div>
                  <h3 className="text-[22px] font-semibold text-[var(--color-ink)]">
                    {sectionA.integrations.title}
                  </h3>
                  <p className="mt-2 max-w-[34ch] text-[14px] leading-relaxed text-[var(--color-body)]">
                    {sectionA.integrations.body}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {integrationIcons.map((i) => (
                    <span
                      key={i.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-ink)] shadow-[0_1px_2px_rgba(20,18,31,0.04)] transition-transform hover:-translate-y-0.5 hover:text-[var(--color-brand-500)]"
                      title={i.label}
                      aria-label={i.label}
                    >
                      {i.node}
                    </span>
                  ))}
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-dashed border-[var(--color-brand-500)] text-[12px] font-medium text-[var(--color-brand-500)]">
                    +42
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Stat cell — purple */}
            <Reveal delay={0.15}>
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)] p-7 text-white">
                <svg
                  aria-hidden
                  viewBox="0 0 400 400"
                  className="absolute -right-20 -top-24 h-[360px] w-[360px] opacity-[0.18]"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <circle
                      key={i}
                      cx="200"
                      cy="200"
                      r={20 + i * 18}
                      stroke="white"
                      strokeWidth="0.8"
                      fill="none"
                    />
                  ))}
                </svg>
                <div className="relative grid grid-cols-[auto_1fr] items-end gap-x-5 gap-y-1">
                  <p
                    className="text-[64px] leading-none font-semibold tracking-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {sectionA.stat.number}
                  </p>
                  <p className="pb-2 text-[13.5px] leading-snug text-white/85">
                    {sectionA.stat.label}
                  </p>
                </div>
                <div className="relative mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-[11.5px] text-white/70">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-mint)]" />
                    Updated daily
                  </span>
                  <span>Across 14 countries</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
