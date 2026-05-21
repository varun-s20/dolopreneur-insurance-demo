import { cn } from "@/lib/cn";

export function SectionEyebrow({
  children,
  align = "left",
  className,
}: {
  children: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-500)]",
        align === "center" && "text-center",
        className,
      )}
    >
      {children}
    </p>
  );
}
