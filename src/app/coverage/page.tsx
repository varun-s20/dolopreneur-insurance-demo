import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Car, Home, Key, Briefcase, Heart } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Coverage",
  description:
    "Lumen Cover translates auto, home, renters, business, and life policies into plain English. Built for the way you actually use insurance.",
};

const tiles = [
  {
    name: "Auto",
    body: "Liability, collision, comprehensive. Rewritten the way you'd describe it to a friend.",
    bullets: ["Multi-car discounts surfaced", "Rideshare endorsements flagged", "Renewal alerts 30 days ahead"],
    Icon: Car,
  },
  {
    name: "Home",
    body: "Dwelling, contents, liability. Flood and quake gaps flagged with what they'd cost.",
    bullets: ["Replacement-cost vs cash-value explained", "Roof age tracking", "ALE limits in plain English"],
    Icon: Home,
  },
  {
    name: "Renters",
    body: "The fastest policy in the lineup. Most renters underinsure by 60%. We don't.",
    bullets: ["Per-item limits checked against your contents", "Building dog policies surfaced", "Roommate splits supported"],
    Icon: Key,
  },
  {
    name: "Business",
    body: "BOP, GL, professional liability. The clauses your accountant flagged, explained.",
    bullets: ["Equipment vs business interruption", "Cyber riders", "Workers' comp where required"],
    Icon: Briefcase,
  },
  {
    name: "Life",
    body: "Term and whole, written by someone who's read a thousand of them. No commission games.",
    bullets: ["Convertibility windows tracked", "Beneficiary review reminders", "Underwriting class explained"],
    Icon: Heart,
  },
];

export default function CoveragePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Coverage"
        pre="Coverage that fits the"
        accent="policy you actually need."
        body="We review five kinds of policies. Each one gets translated, every exclusion flagged, every renewal tracked. Pick the one that brought you here."
      />

      <section className="bg-[var(--color-bg)] py-20 md:py-28">
        <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
          <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {tiles.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.05}>
                <li className="grid grid-cols-1 gap-x-12 gap-y-6 py-12 lg:grid-cols-[1fr_2fr_auto] lg:items-center">
                  <div className="flex items-center gap-5">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-brand-500)]">
                      <t.Icon size={22} strokeWidth={1.5} />
                    </span>
                    <h2 className="text-[26px] font-semibold text-[var(--color-ink)] sm:text-[32px]">
                      {t.name}
                    </h2>
                  </div>
                  <div>
                    <p className="max-w-[58ch] text-[15.5px] leading-relaxed text-[var(--color-body)]">
                      {t.body}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                      {t.bullets.map((b) => (
                        <li
                          key={b}
                          className="text-[12.5px] uppercase tracking-[0.14em] text-[var(--color-body)]"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/quote"
                    className="group/cta inline-flex h-11 items-center gap-2 self-start rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-5 text-[13.5px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand-500)] hover:text-[var(--color-brand-500)] lg:self-center"
                  >
                    Quote {t.name.toLowerCase()}
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0.5"
                    />
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
