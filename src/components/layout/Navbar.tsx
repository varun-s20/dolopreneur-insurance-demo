"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-5 sm:px-6"
    >
      <nav
        className={cn(
          "flex w-full max-w-[1080px] items-center justify-between rounded-full border border-[var(--color-border)]",
          "bg-white/85 px-3 py-2 backdrop-blur-md transition-shadow duration-300 sm:px-4",
          scrolled ? "shadow-[var(--shadow-pill)]" : "shadow-[0_1px_2px_rgba(20,18,31,0.04)]",
        )}
      >
        <a href="#top" className="pl-2 sm:pl-3" aria-label="Lumen Cover home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-[13.5px] text-[var(--color-ink)]/80 transition-colors hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-ink)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href={nav.cta.href} size="sm">
            {nav.cta.label}
          </Button>
        </div>

        <button
          className="rounded-full p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-x-4 top-[68px] rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-card)] md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-[15px] text-[var(--color-ink)] hover:bg-[var(--color-bg-soft)]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[var(--color-border)] pt-3">
            <Button href={nav.cta.href} className="w-full" size="md">
              {nav.cta.label}
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
