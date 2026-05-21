import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Badge({
  children,
  icon,
  className,
}: {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-white",
        "px-3 py-1 text-[12.5px] font-medium text-[var(--color-ink)]",
        "shadow-[0_1px_2px_rgba(20,18,31,0.04)]",
        className,
      )}
    >
      {icon && (
        <span className="text-[var(--color-brand-500)]" aria-hidden>
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
