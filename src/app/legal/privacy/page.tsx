import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Lumen Cover collects, uses, and protects your information.",
};

const sections = [
  {
    title: "What we collect",
    body: "We collect information you give us directly (your name, email, ZIP, and the policies you ask us to review), and a narrow set of technical signals about your device when you use the site. We do not buy supplementary data about you from third-party brokers.",
  },
  {
    title: "Why we collect it",
    body: "Two reasons: to deliver the quote or review you asked for, and to improve the underlying systems that produce them. Aggregate usage tells us whether a new explanation pattern works; it does not identify you.",
  },
  {
    title: "Who we share it with",
    body: "Carriers you authorize, once you authorize them. Our hosting and email vendors, under contracts that prohibit secondary use. State regulators when legally required. We never sell your data, full stop.",
  },
  {
    title: "How long we keep it",
    body: "Active customer data for the life of your account plus seven years (the standard retention period for insurance records). Prospect data not converted to an account is deleted after twelve months. You can request earlier deletion any time.",
  },
  {
    title: "Your rights",
    body: "Access, correct, port, or delete your information at privacy@lumencover.com. California, Colorado, Virginia, Connecticut, and Utah residents have additional rights under state law; we honor the same set everywhere.",
  },
  {
    title: "How we secure it",
    body: "Encryption in transit (TLS 1.3) and at rest (AES-256). Single-tenant database per customer environment. Annual SOC 2 Type II audit, penetration tests quarterly.",
  },
  {
    title: "Changes to this policy",
    body: "When we materially change this policy we email all active customers thirty days before the new terms take effect. We do not back-date.",
  },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal · Privacy"
        pre="The privacy policy,"
        accent="in plain language."
        body="Insurance is built on trust, and trust dies fast under unread fine print. Here is what we collect, why, and what we do with it. Last updated April 2026."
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
                Questions on this policy: <a href="mailto:privacy@lumencover.com" className="text-[var(--color-brand-500)] hover:underline">privacy@lumencover.com</a>.
              </p>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
