"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/Magnetic";

const LINKS: [string, string][] = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["About", "/about"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [showBar, setShowBar] = useState(true);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setShowBar(y < 8 || y < lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div
        className={`overflow-hidden bg-[#0a1628] text-white transition-[max-height] duration-300 ${showBar ? "max-h-10" : "max-h-0"}`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-end gap-4 overflow-x-auto px-5 py-2 text-[12.5px] whitespace-nowrap sm:gap-6 sm:px-7 sm:text-[13px]">
          <a href="tel:+919818747929" className="flex items-center gap-1.5 text-[#c7d3e6] transition-colors hover:text-white">
            <Phone className="h-3.5 w-3.5 shrink-0" /> +91 9818747929
          </a>
          <a href="mailto:marketing@novexa-global.in" className="hidden items-center gap-1.5 text-[#c7d3e6] transition-colors hover:text-white sm:flex">
            <Mail className="h-3.5 w-3.5 shrink-0" /> marketing@novexa-global.in
          </a>
        </div>
      </div>

      <nav className="flex items-center justify-between border-b border-[#e6ebf3] bg-white px-5 py-3 sm:px-7">
        <Link href="/" className="group flex items-center gap-3 rounded-full px-2 py-2 transition-all duration-300 hover:bg-[#f8f9fb]">
          <Image src="/novexa-logo.png" alt="Novexa Global" width={200} height={55} className="h-[28px] w-auto sm:h-[34px]" priority />
        </Link>
        <div className="hidden items-center gap-[30px] md:flex">
          {LINKS.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-[14.5px] font-medium text-[#5b6477] transition-all duration-200 hover:text-[#0a1628]"
            >
              {label}
            </Link>
          ))}
          <Magnetic strength={0.25}>
            <Link href="/contact" className={buttonVariants({ variant: "primary", size: "sm" })}>
              Get a Free Quote
            </Link>
          </Magnetic>
        </div>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="text-[var(--color-ink)] md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute inset-x-0 top-full border-b border-[var(--color-line)] bg-white p-6 md:hidden"
            >
              <div className="flex flex-col gap-4">
                {LINKS.map(([label, href]) => (
                  <Link key={href} href={href} onClick={() => setOpen(false)} className="text-[var(--color-ink)]">
                    {label}
                  </Link>
                ))}
                <a href="tel:+919818747929" className="flex items-center gap-2 text-[var(--color-muted)]">
                  <Phone className="h-4 w-4" /> +91 9818747929
                </a>
                <a href="mailto:marketing@novexa-global.in" className="flex items-center gap-2 text-[var(--color-muted)]">
                  <Mail className="h-4 w-4" /> marketing@novexa-global.in
                </a>
                <Link href="/contact" onClick={() => setOpen(false)} className={buttonVariants({ variant: "primary" }) + " mt-2 w-full"}>
                  Get a Free Quote
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}
