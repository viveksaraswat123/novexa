"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Magnetic } from "@/components/ui/Magnetic";

const fade = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 0.15 + i * 0.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const TRUST = [
  ["6+", "Years Executing"],
  ["100+", "Clients"],
  ["24+", "States Covered"],
];

export function Hero() {
  return (
    <header className="relative overflow-hidden bg-white">

      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#fff7ed_0%,transparent_40%),radial-gradient(circle_at_bottom_left,#eff6ff_0%,transparent_40%)]" />

      <div className="relative z-10 mx-auto max-w-[1450px] px-5 pb-14 pt-[132px] sm:px-6 sm:pb-20 sm:pt-[148px] lg:px-10 lg:py-32 lg:pt-[168px]">

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:grid-cols-[0.95fr_1.05fr]">

          {/* LEFT */}
          <motion.div
            initial="hidden"
            animate="show"
            className="space-y-6 sm:space-y-8"
          >

            <motion.div variants={fade} custom={0}>

              <h1 className="max-w-xl text-[clamp(30px,7vw,44px)] font-black leading-[1.15] tracking-[-0.03em] text-[#0a0f1a]">

                We turn your brand into{" "}

                <span className="text-[#f97316]">
                  something people remember.
                </span>

              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-[#5f6b80] sm:mt-6 sm:text-lg sm:leading-9">

                POSM Manufacturing, Printing & Packaging,
                Custom Display Units, Corporate Gifting,
                and Event & Campaign Activations -
                One execution partner from concept to installation,
                delivering across PAN India.

              </p>

            </motion.div>

            {/* CTA */}

            <motion.div
              variants={fade}
              custom={1}
              className="flex flex-wrap gap-3 sm:gap-4"
            >

              <Magnetic>
                <Link
                  href="/contact"
                  className="
                  group
                  inline-flex
                  items-center
                  rounded-full
                  bg-[#f97316]
                  px-6
                  py-3.5
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:scale-[1.03]
                  hover:bg-[#ea580c]
                  sm:px-8
                  sm:py-4
                  "
                >
                  Get a Free Quote

                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

                </Link>
              </Magnetic>

              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#0a0f1a] transition-all duration-300 hover:border-[#f97316] hover:bg-orange-50 sm:px-8 sm:py-4"
              >
                Explore Services
              </Link>

            </motion.div>

            {/* TRUST */}

            <motion.div
              variants={fade}
              custom={2}
              className="grid grid-cols-3 gap-2.5 sm:gap-5"
            >

              {TRUST.map(([number, label]) => (
                <div
                  key={label}
                  className="
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white/80
                  backdrop-blur
                  p-3
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-orange-200
                  hover:shadow-lg
                  sm:rounded-3xl
                  sm:p-6
                  "
                >
                  <p className="text-xl font-black text-[#0a0f1a] sm:text-4xl">
                    {number}
                  </p>

                  <p className="mt-1 text-[10px] uppercase leading-tight tracking-[0.15em] text-[#5f6b80] sm:mt-2 sm:text-xs sm:tracking-[0.25em]">
                    {label}
                  </p>
                </div>
              ))}

            </motion.div>

          </motion.div>

          {/* RIGHT - video, laptop/desktop only */}

          <motion.div
            variants={fade}
            custom={3}
            initial="hidden"
            animate="show"
            className="relative hidden lg:block"
          >
            <div className="relative ml-auto w-full max-w-[600px] overflow-hidden rounded-[28px] bg-[#0a0f1a] shadow-[0_30px_80px_-20px_rgba(10,15,26,0.25)]">
              <video
                className="h-auto w-full"
                src="/hero-video.mp4"
                poster="/about/office-1.jpg"
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          </motion.div>

        </div>

      </div>

    </header>
  );
}