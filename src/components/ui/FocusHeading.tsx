"use client";

import { useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Heading whose letters "focus in" via the variable optical-size axis.
 * The system signature: same motion the loader uses to introduce the brand,
 * reused on every major page heading to bind the site together.
 *
 * The accent (italic terracotta phrase) is rendered as a separate block.
 */
export function FocusHeading({
  pre,
  accent,
  className,
  style,
  level = "h1",
  baseDelay = 0,
  perChar = 0.04,
  underline = false,
}: {
  pre: string;
  accent?: string;
  className?: string;
  style?: CSSProperties;
  level?: "h1" | "h2";
  baseDelay?: number;
  perChar?: number;
  underline?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = level;

  const renderLetters = (text: string, baseOffset = 0, isAccent = false): ReactNode =>
    text.split("").map((ch, i) => (
      <span
        key={`${ch}-${i}-${isAccent ? "a" : "p"}`}
        className={cn(
          reduce ? "" : "loader-letter",
          isAccent && underline && "accent-underline",
        )}
        style={{
          animationDelay: reduce ? "0ms" : `${baseDelay * 1000 + (baseOffset + i) * perChar * 1000}ms`,
          color: isAccent ? "var(--color-brand-500)" : undefined,
          fontStyle: isAccent ? "italic" : undefined,
        }}
      >
        {ch === " " ? " " : ch}
      </span>
    ));

  return (
    <Tag className={cn("inline-block", className)} style={style}>
      {renderLetters(pre)}
      {accent ? (
        <>
          {" "}
          <span className="inline-block">
            {renderLetters(accent, pre.length + 1, true)}
          </span>
        </>
      ) : null}
    </Tag>
  );
}
