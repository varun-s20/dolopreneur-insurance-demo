import Link from "next/link";
import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "white" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.005em] " +
  "transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-out " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-500)] " +
  "active:translate-y-[1px]";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-brand-500)] text-white hover:bg-[var(--color-brand-700)] shadow-[0_1px_2px_rgba(20,18,31,0.06),0_8px_22px_rgba(91,75,225,0.22)]",
  ghost:
    "bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-bg-soft)]",
  white:
    "bg-white text-[var(--color-ink)] hover:bg-[var(--color-bg-lilac)] shadow-[0_1px_2px_rgba(20,18,31,0.06)]",
  outline:
    "border border-[var(--color-border)] bg-white text-[var(--color-ink)] hover:border-[var(--color-brand-500)] hover:text-[var(--color-brand-500)]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-[14px]",
  lg: "h-12 px-6 text-[15px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
};

type ButtonAsButton = CommonProps & {
  href?: undefined;
} & ComponentPropsWithoutRef<"button">;

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href">;

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "primary",
    size = "md",
    children,
    className,
    icon,
    ...rest
  } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {icon}
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {icon}
      {children}
    </button>
  );
}
