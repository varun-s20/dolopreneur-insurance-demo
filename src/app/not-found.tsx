import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--color-bg-lilac)] px-6">
      <div className="max-w-[460px] text-center">
        <Logo size={28} />
        <p className="mt-10 text-[12px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-500)]">
          404 · Not Covered
        </p>
        <h1
          className="mt-3 text-[40px] leading-[1.08] text-[var(--color-ink)] sm:text-[52px]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          This page isn't in your{" "}
          <em className="text-[var(--color-brand-500)]">policy.</em>
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-body)]">
          The link you followed doesn't exist, or it expired the way old riders sometimes do. Nothing dramatic. Let's get you back.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-brand-500)] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[var(--color-brand-700)]"
        >
          <ArrowLeft size={16} /> Back to coverage
        </Link>
      </div>
    </main>
  );
}
