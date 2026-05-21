import { ArrowRight } from "lucide-react";
import { ctaBanner } from "@/content/home";
import { Reveal } from "@/components/motion/Reveal";
import { Magnet } from "@/components/ui/Magnet";

const colorMap = {
  amber: "#E8C46E",
  purple: "#FBF8F1",
  coral: "#E5A881",
  mint: "#9AB57E",
} as const;

function DonutChart() {
  const total = ctaBanner.donutLegend.reduce((s, l) => s + l.value, 0);
  const r = 52;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex items-center gap-5">
      <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
        <circle cx="70" cy="70" r={r} stroke="rgba(255,255,255,0.12)" strokeWidth="16" fill="none" />
        {ctaBanner.donutLegend.map((l) => {
          const dash = (l.value / total) * c;
          const seg = (
            <circle
              key={l.label}
              cx="70"
              cy="70"
              r={r}
              stroke={colorMap[l.color]}
              strokeWidth="16"
              fill="none"
              strokeDasharray={`${dash} ${c - dash}`}
              strokeDashoffset={-offset}
            />
          );
          offset += dash;
          return seg;
        })}
      </svg>
      <ul className="space-y-2">
        {ctaBanner.donutLegend.map((l) => (
          <li key={l.label} className="flex items-center gap-2 text-[12px] text-white/90">
            <span className="h-2 w-2 rounded-full" style={{ background: colorMap[l.color] }} />
            {l.label}
            <span className="text-white/55">· {l.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TrendChart() {
  const points = [22, 28, 26, 34, 30, 40, 36, 48];
  const max = 48;
  return (
    <div className="rounded-xl bg-white/5 p-3">
      <p className="text-[10px] uppercase tracking-[0.14em] text-white/70">Premium trend</p>
      <div className="mt-2 flex h-[64px] items-end gap-1.5">
        {points.map((p, i) => (
          <span
            key={i}
            className="flex-1 rounded-sm"
            style={{
              height: `${(p / max) * 100}%`,
              background: i === points.length - 1 ? "#E8C46E" : "rgba(251,248,241,0.55)",
            }}
          />
        ))}
      </div>
      <p className="mt-2 text-[11px] text-white/70">Down 12% YoY · Renewal in 14 days</p>
    </div>
  );
}

export function CtaBanner() {
  return (
    <section
      id="quote"
      className="bg-white"
      style={{ paddingBottom: "var(--space-default)" }}
    >
      <div className="mx-auto max-w-[var(--w-wide)] px-6 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-brand-700)] via-[var(--color-brand-700)] to-[var(--color-brand-500)] px-8 py-12 text-white sm:px-12 sm:py-14">
            <div className="noise" aria-hidden />
            <div
              aria-hidden
              className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl"
            />
            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <h2 className="max-w-[460px] text-[32px] leading-[1.1] text-white sm:text-[40px]">
                  {ctaBanner.headline}
                </h2>
                <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-white/85">
                  {ctaBanner.body}
                </p>
                <Magnet className="mt-7 inline-block">
                  <a
                    href={ctaBanner.cta.href}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-medium text-[var(--color-brand-700)] transition-colors hover:bg-[var(--color-bg-lilac)]"
                  >
                    {ctaBanner.cta.label} <ArrowRight size={16} />
                  </a>
                </Magnet>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-white/5 p-4">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-white/70">Coverage breakdown</p>
                  <div className="mt-3"><DonutChart /></div>
                </div>
                <TrendChart />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
