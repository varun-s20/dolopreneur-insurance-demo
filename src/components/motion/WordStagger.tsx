"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

export function WordStagger({
  text,
  delay = 0,
  className,
  accent = false,
}: {
  text: string;
  delay?: number;
  className?: string;
  accent?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={cn("inline", className)}>
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0.1 : 0.55,
            delay: reduce ? 0 : delay + i * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={cn(
            "inline-block whitespace-pre",
            accent && "accent-underline",
          )}
        >
          {w}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </span>
  );
}
