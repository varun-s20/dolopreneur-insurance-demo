import { cn } from "@/lib/cn";

/**
 * Sunrise mark: a horizon line with a cresting arc.
 * Literal to "lumen" (light), matches the documented brand scene
 * (morning sun through tall windows). Two strokes, currentColor.
 */
export function Logo({
  className,
  size = 22,
  showText = true,
  animated = false,
}: {
  className?: string;
  size?: number;
  showText?: boolean;
  animated?: boolean;
}) {
  const w = Math.round(size * 1.45);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[var(--color-brand-500)]",
        className,
      )}
      aria-label="Lumen Cover"
    >
      <svg
        width={w}
        height={size}
        viewBox="0 0 32 22"
        fill="none"
        aria-hidden
        className={animated ? "logo-sunrise" : undefined}
      >
        {/* Sun arc, cresting */}
        <path
          d="M4 16 A 12 12 0 0 1 28 16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Horizon */}
        <line
          x1="1"
          y1="20"
          x2="31"
          y2="20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <span
          className="text-[17px] tracking-[-0.025em]"
          style={{
            fontFamily: "var(--font-display)",
            fontVariationSettings: '"opsz" 24, "wght" 600, "wdth" 100',
          }}
        >
          <span className="text-[var(--color-brand-500)]">lumen</span>
          <span className="text-[var(--color-body)]">·</span>
          <span className="text-[var(--color-ink)]">cover</span>
        </span>
      )}
    </span>
  );
}
