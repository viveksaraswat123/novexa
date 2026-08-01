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

      <div className="relative z-10 mx-auto max-w-[1450px] px-6 py-24 lg:px-10 lg:py-32">

        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr] xl:grid-cols-[0.95fr_1.05fr]">

          {/* LEFT */}
          <motion.div
            initial="hidden"
            animate="show"
            className="space-y-8"
          >

            <motion.div variants={fade} custom={0}>

             

              <h1 className="mt-2 max-w-xl text-[clamp(28px,3.6vw,44px)] font-black leading-[1.15] tracking-[-0.03em] text-[#0a0f1a]">

                We turn your brand into{" "}

                <span className="text-[#f97316]">
                  something people remember.
                </span>

              </h1>

              <p className="mt-6 max-w-xl text-lg leading-9 text-[#5f6b80]">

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
              className="flex flex-wrap gap-4"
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
                  px-8
                  py-4
                  text-sm
                  font-semibold
                  text-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:scale-[1.03]
                  hover:bg-[#ea580c]
                  "
                >
                  Get a Free Quote

                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

                </Link>
              </Magnetic>

              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-[#0a0f1a] transition-all duration-300 hover:border-[#f97316] hover:bg-orange-50"
              >
                Explore Services
              </Link>

            </motion.div>

            {/* TRUST */}

            <motion.div
              variants={fade}
              custom={2}
              className="grid grid-cols-3 gap-5"
            >

              {TRUST.map(([number, label]) => (
                <div
                  key={label}
                  className="
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white/80
                  backdrop-blur
                  p-6
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-orange-200
                  hover:shadow-lg
                  "
                >
                  <p className="text-4xl font-black text-[#0a0f1a]">
                    {number}
                  </p>

                  <p className="mt-2 text-xs uppercase tracking-[0.25em] text-[#5f6b80]">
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