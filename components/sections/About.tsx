"use client";

import { motion, useInView } from "framer-motion";
import { Lightbulb, Printer, Target } from "lucide-react";
import { useRef } from "react";

const values = [
  { icon: Lightbulb, title: "Innovate", description: "Creative ideas that deliver" },
  { icon: Printer, title: "Execute", description: "Precision in every detail" },
  { icon: Target, title: "Excel", description: "Exceeding client expectations" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="bg-[#060c18] py-24 text-white">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div ref={ref} className="space-y-10">
          <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={containerVariants} className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div variants={itemVariants} className="max-w-2xl">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">// About Us</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">ABOUT US</h2>
              <p className="mt-5 text-lg leading-8 text-[#8a9ab5]">
                We are a leading provider of branding, printing, retail branding, POSM manufacturing, corporate gifting, promotional products and event activation solutions.
              </p>
              <p className="mt-4 text-lg leading-8 text-[#8a9ab5]">
                We help businesses enhance their brand visibility through innovative, high-quality and cost-effective marketing solutions across India.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="rounded-2xl border border-[#1a2a42] bg-[#0b1628] p-6 sm:p-8">
              <div className="space-y-4">
                {values.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="flex items-center gap-4 rounded-xl border border-[#1a2a42] bg-[#0f1e36] px-4 py-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1e3a5f] text-[#f97316]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{title}</h3>
                      <p className="text-sm text-[#8a9ab5]">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
