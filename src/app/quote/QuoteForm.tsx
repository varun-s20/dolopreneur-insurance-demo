"use client";

import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "ok";
type Errors = Partial<Record<"name" | "email" | "zip" | "kind", string>>;

const KINDS = ["Auto", "Home", "Renters", "Business", "Life"] as const;

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const zipRef = useRef<HTMLInputElement | null>(null);
  const reduce = useReducedMotion();

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const zip = String(data.get("zip") || "").trim();
    const kind = String(data.get("kind") || "").trim();
    if (name.length < 2) e.name = "We need a name to put on the quote.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "That doesn't look like an email yet.";
    if (!/^\d{5}(-\d{4})?$/.test(zip)) e.zip = "A 5-digit ZIP, please.";
    if (!kind) e.kind = "Pick the kind of coverage you want quoted.";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      // Focus the first invalid field (UX/UI rule: focus-management).
      if (errs.name) nameRef.current?.focus();
      else if (errs.email) emailRef.current?.focus();
      else if (errs.zip) zipRef.current?.focus();
      return;
    }
    setStatus("submitting");
    // Simulated network delay so the loading state is observable.
    await new Promise((r) => setTimeout(r, 1100));
    setStatus("ok");
  }

  if (status === "ok") {
    return (
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-10"
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--color-brand-500)] text-[var(--color-bg)]">
          <Check size={20} strokeWidth={3} />
        </span>
        <h2
          className="mt-5 text-[28px] leading-[1.15] text-[var(--color-ink)] sm:text-[32px]"
          style={{
            fontFamily: "var(--font-display)",
            fontVariationSettings: '"opsz" 48, "wght" 500, "wdth" 100',
          }}
        >
          Got it. Quote on the way.
        </h2>
        <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-[var(--color-body)]">
          We'll have a translated quote in your inbox within four business hours. If you don't see it, check the folder named after the worst part of your last carrier's auto-renewal email.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setErrors({});
            }}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-brand-500)] px-5 text-[14px] font-medium text-[var(--color-bg)] hover:bg-[var(--color-brand-700)]"
          >
            Request another <ArrowRight size={14} />
          </button>
          <a
            href="/coverage"
            className="inline-flex h-11 items-center rounded-full px-5 text-[14px] font-medium text-[var(--color-ink)] hover:text-[var(--color-brand-500)]"
          >
            Browse coverage types
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-7 sm:p-10"
    >
      <Field
        label="Your name"
        name="name"
        type="text"
        autoComplete="name"
        error={errors.name}
        inputRef={nameRef}
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-[2fr_1fr]">
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          error={errors.email}
          inputRef={emailRef}
        />
        <Field
          label="ZIP"
          name="zip"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={10}
          error={errors.zip}
          inputRef={zipRef}
        />
      </div>

      <fieldset>
        <legend className="text-[12.5px] font-medium text-[var(--color-ink)]">
          Coverage type
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <label
              key={k}
              className="group/chip cursor-pointer rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 text-[13px] text-[var(--color-ink)] transition-colors has-[:checked]:border-[var(--color-brand-500)] has-[:checked]:bg-[var(--color-brand-500)] has-[:checked]:text-[var(--color-bg)] hover:border-[var(--color-brand-500)]/40"
            >
              <input type="radio" name="kind" value={k} className="sr-only" />
              {k}
            </label>
          ))}
        </div>
        {errors.kind && (
          <p className="mt-2 text-[12.5px] text-[var(--color-brand-700)]" role="alert">
            {errors.kind}
          </p>
        )}
      </fieldset>

      <div className="grid grid-cols-1 items-center gap-4 border-t border-[var(--color-border)] pt-6 sm:grid-cols-[1fr_auto]">
        <p className="text-[12.5px] leading-relaxed text-[var(--color-body)]">
          By submitting you let us share these details with up to three carriers. We never sell your data.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cn(
            "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-brand-500)] px-6 text-[14.5px] font-medium text-[var(--color-bg)]",
            "transition-colors hover:bg-[var(--color-brand-700)]",
            "disabled:cursor-default disabled:opacity-80",
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "submitting" ? (
              <motion.span
                key="submitting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2"
              >
                <Loader2 size={16} className="animate-spin" />
                Sending
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="inline-flex items-center gap-2"
              >
                Get my quote <ArrowRight size={16} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  autoComplete,
  inputMode,
  maxLength,
  error,
  inputRef,
}: {
  label: string;
  name: string;
  type: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  maxLength?: number;
  error?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <label className="block">
      <span className="text-[12.5px] font-medium text-[var(--color-ink)]">{label}</span>
      <input
        ref={inputRef}
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-err` : undefined}
        className={cn(
          "mt-2 block w-full rounded-xl border bg-[var(--color-bg)] px-4 py-3 text-[15px] text-[var(--color-ink)]",
          "transition-colors placeholder:text-[var(--color-body)]/60",
          "focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/30",
          error
            ? "border-[var(--color-brand-700)] focus:border-[var(--color-brand-700)]"
            : "border-[var(--color-border)] focus:border-[var(--color-brand-500)]",
        )}
      />
      {error && (
        <p id={`${name}-err`} role="alert" className="mt-1.5 text-[12.5px] text-[var(--color-brand-700)]">
          {error}
        </p>
      )}
    </label>
  );
}
