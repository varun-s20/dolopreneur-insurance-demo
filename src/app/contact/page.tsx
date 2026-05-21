import type { Metadata } from "next";
import { Mail, MessageSquare, Phone, MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to a person at Lumen Cover. Real humans, weekdays 8 to 6 Pacific.",
};

const channels = [
  {
    Icon: Mail,
    label: "Email",
    value: "hello@lumencover.com",
    note: "Answered within four business hours.",
    href: "mailto:hello@lumencover.com",
  },
  {
    Icon: Phone,
    label: "Phone",
    value: "(510) 555-0114",
    note: "Mon–Fri, 8am–6pm Pacific.",
    href: "tel:+15105550114",
  },
  {
    Icon: MessageSquare,
    label: "Live chat",
    value: "Inside the app",
    note: "Median response, 90 seconds.",
    href: "/quote",
  },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        pre="Talk to a"
        accent="person."
        body="No phone trees, no chatbot maze. Three ways to reach us, all of them answered by someone who's read your policy."
      />

      <section className="bg-[var(--color-bg)] py-24 md:py-32">
        <div className="mx-auto max-w-[var(--w-default)] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {channels.map((c, i) => (
                  <Reveal key={c.label} delay={i * 0.06}>
                    <li>
                      <a
                        href={c.href}
                        className="group/c flex items-center gap-6 py-7 transition-colors hover:bg-[var(--color-bg-soft)]"
                      >
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-brand-500)] transition-colors group-hover/c:border-[var(--color-brand-500)]">
                          <c.Icon size={20} strokeWidth={1.5} />
                        </span>
                        <div className="flex-1">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-body)]">
                            {c.label}
                          </p>
                          <p
                            className="mt-1.5 text-[22px] text-[var(--color-ink)]"
                            style={{
                              fontFamily: "var(--font-display)",
                              fontVariationSettings: '"opsz" 32, "wght" 500, "wdth" 100',
                            }}
                          >
                            {c.value}
                          </p>
                          <p className="mt-1 text-[13px] text-[var(--color-body)]">{c.note}</p>
                        </div>
                      </a>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal delay={0.15} className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-brand-500)]">
                  Office
                </p>
                <p
                  className="mt-3 text-[22px] leading-[1.25] text-[var(--color-ink)]"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontVariationSettings: '"opsz" 32, "wght" 500, "wdth" 100',
                  }}
                >
                  1428 Telegraph Avenue, <br />
                  Oakland, CA 94612
                </p>
                <p className="mt-4 flex items-start gap-2 text-[13.5px] leading-relaxed text-[var(--color-body)]">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[var(--color-brand-500)]" />
                  Visits by appointment. We bring the coffee.
                </p>
                <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                  <p className="text-[12.5px] uppercase tracking-[0.18em] text-[var(--color-body)]">
                    Press inquiries
                  </p>
                  <p className="mt-1.5 text-[14px] text-[var(--color-ink)]">
                    press@lumencover.com
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
