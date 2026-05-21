"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Chip({
  active,
  onClick,
  children,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      className={cn(
        "relative inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-500)]",
        active
          ? "text-white"
          : "text-[var(--color-body)] hover:text-[var(--color-ink)]",
      )}
    >
      {active && (
        <motion.span
          layoutId="chip-active"
          className="absolute inset-0 -z-10 rounded-full bg-[var(--color-brand-500)] shadow-[0_4px_14px_rgba(91,75,225,0.25)]"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
      {icon}
      <span className="relative">{children}</span>
    </button>
  );
}
