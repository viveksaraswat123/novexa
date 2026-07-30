"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";

const LINKS: [string, string][] = [
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Case Studies", "/case-studies"],
  ["About", "/about"],
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex items-center justify-between transition-all duration-300",
        scrolled
          ? "border-b border-[#e6ebf3] bg-[rgba(248,249,251,0.86)] px-7 py-3 backdrop-blur-xl"
          : "border-b border-transparent px-7 py-[18px]"
      )}
    >
      <Link href="/" className="group flex items-center gap-3 rounded-full px-2 py-2 transition-all duration-300 hover:bg-white/10">
        <span
          className={cn(
            "font-[family-name:var(--font-display)] text-[24px] font-black tracking-[-0.03em] text-white transition-transform duration-300 sm:text-[26px]",
            scrolled ? "text-[#0a1628]" : "text-white"
          )}
          style={{ fontFamily: "'Geist', ui-sans-serif, system-ui, sans-serif" }}
        >
          Novexa
        </span>
        <span
          className={cn(
            "font-[family-name:var(--font-display)] text-[24px] font-black tracking-[-0.03em] transition-transform duration-300 sm:text-[26px]",
            scrolled ? "text-[#0a1628]" : "text-white"
          )}
        >
          Global
        </span>
      </Link>
      <div className="hidden items-center gap-[30px] md:flex">
        {LINKS.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "text-[14.5px] font-medium transition-all duration-200",
              scrolled ? "text-[#5b6477] hover:text-[#0a1628]" : "text-white/75 hover:text-white"
            )}
          >
            {label}
          </Link>
        ))}
        <Magnetic strength={0.25}>
          <Link href="/contact" className={buttonVariants({ variant: "primary", size: "sm" })}>
            Get a Sourcing Plan
          </Link>
        </Magnetic>
      </div>

      <button
        aria-label="Menu"
        onClick={() => setOpen((v) => !v)}
        className={cn("md:hidden", scrolled ? "text-[var(--color-ink)]" : "text-white")}
      >
        {open ? <X /> : <Menu />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-0 top-full border-b border-[var(--color-line)] bg-[var(--color-off)] p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {LINKS.map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="text-[var(--color-ink)]">
                  {label}
                </Link>
              ))}
              <Link href="/contact" onClick={() => setOpen(false)} className={buttonVariants({ variant: "primary" }) + " mt-2 w-full"}>
                Get a Sourcing Plan
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
