import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { FocusHeading } from "@/components/ui/FocusHeading";

export const metadata: Metadata = {
  title: "Coming soon",
  description: "This page is in progress. The rest of the site is not.",
};

export default function SoonPage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden bg-[var(--color-bg-soft)] py-32 md:py-44">
        <div className="noise" aria-hidden />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[480px] max-w-[900px]"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(197,106,74,0.10), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-[640px] px-6 text-center sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--color-brand-500)]">
            In progress
          </p>
          <FocusHeading
            pre="This page is being"
            accent="written."
            underline
            className="mx-auto mt-6 max-w-[14ch] text-[40px] leading-[1.0] text-[var(--color-ink)] sm:text-[56px] lg:text-[64px]"
            style={{
              fontFamily: "var(--font-display)",
              fontVariationSettings: '"opsz" 96, "wght" 500, "wdth" 100',
            }}
            baseDelay={0.1}
          />
          <p className="mx-auto mt-7 max-w-[48ch] text-[15.5px] leading-relaxed text-[var(--color-body)]">
            We'd rather ship one good page than four mediocre ones. While we finish this, the live parts of the site are already covering things end to end.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-brand-500)] px-5 text-[14px] font-medium text-[var(--color-bg)] transition-colors hover:bg-[var(--color-brand-700)]"
            >
              <ArrowLeft size={14} /> Back to coverage
            </Link>
            <a
              href="mailto:hello@lumencover.com"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-5 text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand-500)] hover:text-[var(--color-brand-500)]"
            >
              <Mail size={14} /> Ask us when it's ready
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
