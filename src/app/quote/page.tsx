import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteForm } from "./QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Two minutes. Five fields. Lumen Cover comes back with a translated quote and the exclusions you'd want flagged before you sign.",
};

export default function QuotePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Quote"
        pre="A quote with"
        accent="the fine print already read."
        body="Five fields. Two minutes. You get back a quote plus the three exclusions we'd want flagged before you signed it. No card, no commitment, no email avalanche."
      />
      <section className="bg-[var(--color-bg)] py-20 md:py-28">
        <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-500)]">
                What happens next
              </p>
              <ol className="mt-5 space-y-5 border-l border-[var(--color-border)] pl-6">
                <li>
                  <p className="num-tab text-[12px] font-semibold tracking-[0.05em] text-[var(--color-brand-500)]">
                    01
                  </p>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-[var(--color-ink)]">
                    We pull comparable rates from three carriers in your state.
                  </p>
                </li>
                <li>
                  <p className="num-tab text-[12px] font-semibold tracking-[0.05em] text-[var(--color-brand-500)]">
                    02
                  </p>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-[var(--color-ink)]">
                    Lumen reads each one and translates the language you'd skim past.
                  </p>
                </li>
                <li>
                  <p className="num-tab text-[12px] font-semibold tracking-[0.05em] text-[var(--color-brand-500)]">
                    03
                  </p>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-[var(--color-ink)]">
                    You get a one-page comparison with three exclusions worth knowing.
                  </p>
                </li>
              </ol>
              <p className="mt-8 max-w-[36ch] text-[12.5px] leading-relaxed text-[var(--color-body)]">
                We don't share your information with carriers until you ask us to. Read our privacy policy.
              </p>
            </aside>
            <div className="lg:col-span-8">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
