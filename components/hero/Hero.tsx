"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/Magnetic";

// WebGL must never run on the server
const Globe = dynamic(() => import("./Globe"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[var(--color-navy)]" />,
});

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const TRUST = [
  ["12+", "Years executing"],
  ["500+", "Projects delivered"],
  ["25+", "States covered"],
];

export function Hero() {
  return (
    <header className="relative min-h-screen overflow-hidden bg-[#060c18]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.12),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(35,75,133,0.25),_transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,_rgba(6,12,24,0.92)_0%,_rgba(6,12,24,0.6)_40%,_transparent_65%),linear-gradient(180deg,_rgba(6,12,24,0.5)_0%,_transparent_25%,_transparent_60%,_rgba(6,12,24,0.95)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1400px] items-center px-5 py-28 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6 xl:grid-cols-[1fr_1.1fr]">
          <motion.div initial="hidden" animate="show" className="relative z-10 space-y-7 sm:space-y-8">
            <motion.div variants={fade} className="max-w-xl" custom={0}>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.32em] text-[#4a7fa5]">
                // Executing Ideas · Expanding Brands
              </span>
              <h1 className="mt-5 text-[clamp(34px,7vw,72px)] font-black leading-[0.98] text-white sm:mt-6 sm:leading-[0.95]">
                We turn your brand into <span className="text-[#f97316]">something people remember.</span>
              </h1>
              <p className="mt-4 max-w-[520px] text-[15px] leading-7 text-[#8a9ab5] sm:mt-5 sm:text-base sm:leading-8">
                Branding, printing, POSM manufacturing, corporate gifting and event activations - one partner that owns execution from concept to install, PAN India.
              </p>
            </motion.div>

            <motion.div variants={fade} custom={1} className="flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/contact" className="group rounded-full bg-[#f97316] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(249,115,22,0.22)] transition hover:bg-[#ea580c]">
                  Get a Free Quote
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <a href="/services" className={buttonVariants({ variant: "ghost" }) + " rounded-full px-6 py-3 text-sm font-semibold text-white/90 border-white/20 hover:border-[#f97316] hover:text-white"}>
                Explore Our Services
              </a>
            </motion.div>

            <motion.div variants={fade} custom={2} className="grid grid-cols-3 gap-3 sm:gap-4">
              {TRUST.map(([n, l]) => (
                <div key={l} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:rounded-3xl sm:p-5">
                  <p className="text-2xl font-black text-white sm:text-3xl">{n}</p>
                  <p className="mt-1.5 text-[10px] uppercase leading-tight tracking-[0.2em] text-[#8a9ab5] sm:mt-2 sm:text-sm sm:tracking-[0.24em]">{l}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="relative -mx-5 h-[340px] w-[calc(100%+2.5rem)] sm:-mx-8 sm:h-[440px] sm:w-[calc(100%+4rem)] lg:mx-0 lg:h-[620px] lg:w-full lg:translate-x-[6%] xl:h-[700px] xl:translate-x-[10%]">
            <Globe />
          </div>
        </div>
      </div>
    </header>
  );
}
