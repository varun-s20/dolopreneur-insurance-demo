import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

/**
 * Shared shell for every page that isn't the long-scroll home.
 * Home assembles its own sections inline because it shares state
 * (loading screen, hero animation timings) with the page entrance.
 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-[120px] sm:pt-[140px]">{children}</main>
      <Footer />
    </>
  );
}
