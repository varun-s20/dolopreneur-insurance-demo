import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lumen Cover is a quiet insurance company for people tired of loud ones. Founded in 2024, headquartered in Oakland.",
};

const principles = [
  {
    title: "Plain language, always.",
    body: "If a clause needs an attorney to read, it needs a rewrite. Every policy you touch is translated, every exclusion flagged before you sign.",
  },
  {
    title: "Quiet by default.",
    body: "We will never email you about a sale, retarget you on Instagram, or auto-renew at 11:59 PM. One monthly digest, opt-in.",
  },
  {
    title: "Brokers in the loop.",
    body: "Lumen complements brokers, it doesn't replace them. Eighty-four percent of our customers come through an independent agent.",
  },
];

const timeline = [
  { year: "2024", note: "Founded in Oakland after two years of policy reviews for friends." },
  { year: "2024", note: "Series A from carriers who were tired of explaining their own paperwork." },
  { year: "2025", note: "Crossed one million reviewed policies in seven months." },
  { year: "2026", note: "Licensed in all fifty U.S. states, three Canadian provinces." },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        pre="A quiet company for"
        accent="loud paperwork."
        body="We started Lumen Cover because every person we knew had signed something they didn't read. Not out of laziness, but because insurance is written for the carrier, not the carrier's customer. We translate it back."
      />

      <section className="bg-[var(--color-bg)] py-24 md:py-32">
        <div className="mx-auto grid max-w-[var(--w-default)] grid-cols-1 gap-x-16 gap-y-12 px-6 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-500)]">
                Principles
              </p>
              <h2 className="mt-3 text-[28px] leading-[1.15] sm:text-[34px]">
                Three things we won't compromise on.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ul className="divide-y divide-[var(--color-border)]">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06}>
                  <li className="grid grid-cols-[auto_1fr] gap-x-6 py-7">
                    <span
                      className="num-tab text-[14px] font-medium text-[var(--color-body)]"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontVariationSettings: '"opsz" 24, "wght" 500, "wdth" 100',
                      }}
                    >
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-[18px] font-semibold text-[var(--color-ink)]">
                        {p.title}
                      </h3>
                      <p className="mt-2 max-w-[58ch] text-[15px] leading-relaxed text-[var(--color-body)]">
                        {p.body}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="leadership"
        className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-500)]">
                  Where we are
                </p>
                <h2 className="mt-3 text-[28px] leading-[1.15] sm:text-[34px]">
                  Two years in,{" "}
                  <em className="text-[var(--color-brand-500)]">a million policies later.</em>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <ol className="space-y-6 border-l border-[var(--color-border)] pl-7">
                {timeline.map((t, i) => (
                  <Reveal key={`${t.year}-${i}`} delay={i * 0.05}>
                    <li className="relative">
                      <span className="absolute -left-[33px] top-1.5 grid h-3 w-3 place-items-center rounded-full border border-[var(--color-brand-500)] bg-[var(--color-bg)]">
                        <span className="h-1 w-1 rounded-full bg-[var(--color-brand-500)]" />
                      </span>
                      <p
                        className="num-tab text-[13px] font-semibold tracking-[0.05em] text-[var(--color-brand-500)]"
                      >
                        {t.year}
                      </p>
                      <p className="mt-1 max-w-[58ch] text-[15.5px] leading-relaxed text-[var(--color-ink)]">
                        {t.note}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
