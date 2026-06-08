"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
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
  ["5+", "Countries served"],
  ["100+", "Vetted suppliers"],
  ["96%", "On-time delivery"],
];

export function Hero() {
  return (
    <header className="relative h-screen min-h-[660px] overflow-hidden bg-[var(--color-navy)]">
      {/* ambient glow BEHIND the canvas (shows through the transparent WebGL bg) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(56% 56% at 70% 42%, rgba(35,75,133,.22), transparent 72%)" }}
      />

      <Globe />

      {/* darkening for text legibility ONLY - left + edges, leaves the globe clear */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,22,40,.80) 0%, rgba(10,22,40,.32) 38%, transparent 56%), linear-gradient(180deg, rgba(10,22,40,.35) 0%, transparent 22%, transparent 60%, rgba(10,22,40,.90) 100%)",
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-[3] flex items-center pt-20">
        <div className="mx-auto w-full max-w-[1200px] px-7">
          <div className="pointer-events-auto max-w-[620px]">
            <motion.span custom={0} variants={fade} initial="hidden" animate="show" className="kicker">
              Global Sourcing &amp; Trade
            </motion.span>

            <motion.h1
              custom={1}
              variants={fade}
              initial="hidden"
              animate="show"
              className="heading mt-[18px] mb-5 text-white"
              style={{ fontSize: "clamp(40px,5vw,68px)" }}
            >
              Connecting businesses to{" "}
              <span className="text-[var(--color-orange)]">global supply networks.</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mb-[30px] max-w-[480px] text-[clamp(16px,1.4vw,18.5px)] leading-relaxed text-[rgba(233,238,247,.74)]"
            >
              Source products, verify suppliers, negotiate confidently, and scale internationally -
              with a sourcing partner that owns the outcome end to end.
            </motion.p>

            <motion.div custom={3} variants={fade} initial="hidden" animate="show" className="flex flex-wrap gap-3">
              <Magnetic>
                <Button className="group">
                  Get a Sourcing Plan
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Button>
              </Magnetic>
              <a href="#reach" className={buttonVariants({ variant: "ghost" })}>
                Explore Our Network
              </a>
            </motion.div>

            <motion.div custom={4} variants={fade} initial="hidden" animate="show" className="mt-[38px] flex flex-wrap gap-[26px]">
              {TRUST.map(([n, l]) => (
                <div key={l} className="flex flex-col gap-[3px]">
                  <b className="tnum font-[family-name:var(--font-display)] text-[28px] font-bold text-white">{n}</b>
                  <span className="text-sm text-[rgba(159,182,214,.85)]">{l}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-[26px] left-1/2 z-[3] flex -translate-x-1/2 flex-col items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.2em] text-[rgba(159,182,214,.7)]">
        <span>SCROLL</span>
        <motion.span
          className="h-[34px] w-px origin-top bg-gradient-to-b from-[var(--color-orange)] to-transparent"
          animate={{ scaleY: [0.2, 1, 0.2] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </header>
  );
}
