import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms of using Lumen Cover.",
};

const sections = [
  {
    title: "What this service is",
    body: "Lumen Cover provides policy reviews, plain-English summaries, claim assistance, and quote comparison. We are an insurance brokerage licensed in all fifty U.S. states (NPN 20448391). We are not an insurance carrier; we do not underwrite policies ourselves.",
  },
  {
    title: "Who can use it",
    body: "Adults aged 18 or older with a valid mailing address in a state where we are licensed. Business plans are available to U.S.-domiciled entities. We reserve the right to decline service in ways consistent with applicable law.",
  },
  {
    title: "What you agree to",
    body: "Provide accurate information. Don't impersonate someone else. Don't try to break things on purpose. Cancel any time, no fee. Pay for the plan you signed up for through the billing cycle in which you cancel.",
  },
  {
    title: "What we agree to",
    body: "Deliver the service described on your plan. Translate clauses honestly, even when the answer is unflattering to a carrier. Respond to support within posted hours. Notify you thirty days before material changes to these terms.",
  },
  {
    title: "Limits",
    body: "Our reviews are advisory. Final coverage decisions rest with the carrier issuing the policy. We are not responsible for losses arising from a carrier's denial of a claim, although we will help you appeal one. Our aggregate liability under these terms is capped at the amount you paid us in the prior twelve months.",
  },
  {
    title: "Disputes",
    body: "We try mediation first, governed by JAMS rules in Alameda County, California. If mediation fails after sixty days, disputes proceed in the state or federal courts of Alameda County. No class actions.",
  },
  {
    title: "Changes",
    body: "When we materially change these terms we email all active customers thirty days in advance. Continued use after the effective date constitutes acceptance. Don't like the change, cancel any time without penalty.",
  },
];

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal · Terms"
        pre="The terms of using"
        accent="Lumen Cover."
        body="A short, readable contract. If something here is unclear, email legal@lumencover.com and a human will rewrite it. Last updated April 2026."
      />
      <article className="bg-[var(--color-bg)] py-20 md:py-28">
        <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
            <nav className="text-[13px] lg:col-span-3" aria-label="On this page">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-body)]">
                On this page
              </p>
              <ol className="mt-4 space-y-2 border-l border-[var(--color-border)] pl-4">
                {sections.map((s, i) => (
                  <li key={s.title}>
                    <a
                      href={`#s-${i}`}
                      className="text-[var(--color-body)] transition-colors hover:text-[var(--color-brand-500)]"
                    >
                      <span className="num-tab text-[11px] mr-2 text-[var(--color-brand-500)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="lg:col-span-9">
              <div className="space-y-12">
                {sections.map((s, i) => (
                  <section key={s.title} id={`s-${i}`} className="scroll-mt-32">
                    <p
                      className="num-tab text-[12px] font-semibold tracking-[0.05em] text-[var(--color-brand-500)]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-2 text-[24px] leading-[1.2] text-[var(--color-ink)] sm:text-[28px]">
                      {s.title}
                    </h2>
                    <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-[var(--color-body)]">
                      {s.body}
                    </p>
                  </section>
                ))}
              </div>
              <p className="mt-16 max-w-[68ch] border-t border-[var(--color-border)] pt-6 text-[13px] text-[var(--color-body)]">
                Questions on these terms: <a href="mailto:legal@lumencover.com" className="text-[var(--color-brand-500)] hover:underline">legal@lumencover.com</a>.
              </p>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
