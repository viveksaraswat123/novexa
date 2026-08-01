"use client";

import { motion, useInView } from "framer-motion";
import { Eye, Target } from "lucide-react";
import { useRef } from "react";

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

export default function VisionMission() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section aria-label="Vision and Mission" className="bg-[#f8f9fb] py-24 text-[#0a0f1a]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div ref={ref} className="py-4">
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="space-y-8"
          >
            <div className="max-w-2xl">
              <p className="text-[1.05rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">// Vision & Mission</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0f1a] md:text-4xl">
                Building brands that stay memorable.
              </h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div variants={itemVariants} className="rounded-2xl border border-[#e6ebf3] bg-white p-8 shadow-sm">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#1e3a5f] text-[#f97316]">
                  <Eye className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-[#0a0f1a]">Our Vision</h3>
                <p className="mt-4 leading-7 text-[#5f6b80]">
                  To become India&apos;s most trusted branding and marketing solutions company by delivering innovative and customer-focused services.
                </p>
              </motion.div>
              <motion.div variants={itemVariants} className="rounded-2xl border border-[#e6ebf3] bg-white p-8 shadow-sm">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#f97316] text-white">
                  <Target className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold text-[#0a0f1a]">Our Mission</h3>
                <ul className="mt-4 space-y-3 text-[#5f6b80]">
                  <li>• Deliver premium quality solutions</li>
                  <li>• Ensure timely execution</li>
                  <li>• Build long-term client relationships</li>
                  <li>• Create impactful brand experiences</li>
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
