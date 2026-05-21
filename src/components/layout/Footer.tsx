"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Twitter, Linkedin, Github, Check } from "lucide-react";
import { footer } from "@/content/home";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const [status, setStatus] = useState<"idle" | "ok">("idle");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] pt-16 pb-10">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr]">
          {/* Brand + newsletter */}
          <div>
            <Logo size={26} />
            <p className="mt-5 max-w-[320px] text-[14px] leading-relaxed text-[var(--color-body)]">
              {footer.tagline}
            </p>
            <form
              className="mt-7 max-w-[360px]"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                if (!data.get("email")) return;
                setStatus("ok");
                e.currentTarget.reset();
                setTimeout(() => setStatus("idle"), 6000);
              }}
              aria-label="Subscribe to the monthly coverage digest"
            >
              <label
                htmlFor="newsletter-email"
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-body)]"
              >
                {footer.newsletter.title}
              </label>
              <div className="mt-3 flex items-stretch overflow-hidden rounded-full border border-[var(--color-border)] bg-white transition-colors focus-within:border-[var(--color-brand-500)]">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  disabled={status === "ok"}
                  placeholder={footer.newsletter.placeholder}
                  className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-body)]/70 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={status === "ok"}
                  className="inline-flex items-center gap-1.5 bg-[var(--color-brand-500)] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[var(--color-brand-700)] disabled:cursor-default disabled:hover:bg-[var(--color-brand-500)]"
                >
                  {status === "ok" ? (
                    <>
                      <Check size={14} strokeWidth={3} />
                      <span>On the list</span>
                    </>
                  ) : (
                    <>
                      <span>{footer.newsletter.cta}</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </div>
              <p
                className="mt-2 min-h-[16px] text-[12px] text-[var(--color-body)] transition-opacity"
                aria-live="polite"
              >
                {status === "ok"
                  ? "Thanks. We send once a month. Never more."
                  : "One email a month, calmer than your inbox."}
              </p>
            </form>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footer.columns.map((c) => (
              <div key={c.title}>
                <h3
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink)]"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {c.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[13.5px] text-[var(--color-body)] transition-colors hover:text-[var(--color-ink)]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-6 text-[12px] text-[var(--color-body)] sm:flex-row sm:items-center">
          <p className="max-w-[680px] leading-relaxed">
            © {year} {footer.small}
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Twitter"
              className="rounded-full p-2 transition-colors hover:bg-[var(--color-bg-lilac)] hover:text-[var(--color-brand-500)]"
            >
              <Twitter size={16} />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="rounded-full p-2 transition-colors hover:bg-[var(--color-bg-lilac)] hover:text-[var(--color-brand-500)]"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="#"
              aria-label="GitHub"
              className="rounded-full p-2 transition-colors hover:bg-[var(--color-bg-lilac)] hover:text-[var(--color-brand-500)]"
            >
              <Github size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
