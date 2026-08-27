"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Users, Lightbulb, ShieldCheck, Clock3, IndianRupee, MapPin, Layers3, CheckCircle2 } from "lucide-react";

const reasons = [
  { label: "Experienced & Professional Team", icon: Users },
  { label: "Creative & Innovative Solutions", icon: Lightbulb },
  { label: "Premium Quality Assurance", icon: ShieldCheck },
  { label: "Timely Delivery & On-Time Execution", icon: Clock3 },
  { label: "Competitive Pricing", icon: IndianRupee },
  { label: "PAN India Services", icon: MapPin },
  { label: "End-to-End Solutions", icon: Layers3 },
  { label: "100% Customer Satisfaction", icon: CheckCircle2 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -16, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section aria-label="Why Choose Us" className="bg-white py-14 text-[#0a0f1a] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div ref={ref} className="space-y-8">
          <div className="max-w-2xl">
            {/* <p className="text-[1.05rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">// Why Choose Us</p> */}
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0f1a] md:text-4xl">Why choose Novexa Global?</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={containerVariants}
              className="space-y-4"
            >
              {reasons.map(({ label, icon: Icon }) => (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  className="flex items-center gap-4 rounded-xl border border-[#e6ebf3] bg-[#f8f9fb] px-4 py-4"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1e3a5f] text-[#f97316]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-base font-medium text-[#0a0f1a]">{label}</span>
                </motion.div>
              ))}
            </motion.div>
            <motion.div
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[420px] overflow-hidden rounded-3xl border border-[#e6ebf3] shadow-sm"
            >
              <Image src="/why-us/handshake.png" alt="Handshake" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
