// A miniature bar chart shown inside the phone mockup.
// The brief: accents (amber/coral/mint) appear here.

const bars = [
  { label: "Jan", h: 38, color: "var(--color-brand-500)" },
  { label: "Feb", h: 52, color: "var(--color-brand-500)" },
  { label: "Mar", h: 44, color: "var(--color-brand-500)" },
  { label: "Apr", h: 70, color: "var(--color-amber)" },
  { label: "May", h: 56, color: "var(--color-brand-500)" },
  { label: "Jun", h: 64, color: "var(--color-brand-500)" },
];

export function PremiumChart() {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-[var(--shadow-card)]">
      <p className="mb-2 text-[10px] font-medium text-[var(--color-body)]">
        Premium allocation
      </p>
      <div className="flex h-[78px] items-end gap-1.5">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-1 flex-col items-center gap-1">
            <span
              className="w-full rounded-[3px]"
              style={{ height: `${b.h}%`, background: b.color, opacity: b.color === "var(--color-brand-500)" ? 0.18 + b.h / 200 : 1 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-[8px] text-[var(--color-body)]">
        {bars.map((b) => (
          <span key={b.label}>{b.label}</span>
        ))}
      </div>
    </div>
  );
}
