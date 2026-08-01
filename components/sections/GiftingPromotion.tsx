"use client";

import { motion, useInView } from "framer-motion";
import { Gift, Megaphone, PencilRuler, Printer, Users } from "lucide-react";
import { useRef } from "react";

const features = [
  {
    title: "Corporate Gifting",
    description: "Premium gifts for your clients, partners & employees that reflect appreciation and build strong relationships.",
    icon: Gift,
  },
  {
    title: "Promotional Merchandise",
    description: "Branded merchandise that increases your visibility and leaves a lasting impression everywhere.",
    icon: Megaphone,
  },
  {
    title: "Customized Gifts",
    description: "Personalized gifts tailored to your needs with custom branding to make every gift truly special.",
    icon: PencilRuler,
  },
  {
    title: "Branding & Printing",
    description: "High-quality printing & branding solutions on a wide range of products to elevate your brand identity.",
    icon: Printer,
  },
  {
    title: "Employee / Client Gifts",
    description: "Perfect gifts for every occasion to motivate your team and delight your valuable clients.",
    icon: Users,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function GiftingPromotion() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section aria-label="Gifting and Promotion" className="bg-[#f8f9fb] py-24 text-[#0a0f1a]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div ref={ref} className="space-y-8">
          <div className="max-w-3xl">
            <p className="text-[1.05rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">// Gifting & Promotion</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0f1a] md:text-4xl">
              GIFTING &<span className="block text-[#f97316]">PROMOTION</span>
            </h2>
            <p className="mt-4 text-lg text-[#4a5a74]">Thoughtful Gifts. Stronger Relationships. Lasting Impressions.</p>
            <p className="mt-3 leading-7 text-[#5f6b80]">We offer a wide range of premium gifting and promotional solutions that communicate your brand value and strengthen every connection.</p>
          </div>
          <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={containerVariants} className="flex gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:overflow-visible">
            {features.map(({ title, description, icon: Icon }) => (
              <motion.div key={title} variants={itemVariants} className="min-w-[240px] rounded-2xl border border-[#e6ebf3] bg-white p-6 shadow-sm md:min-w-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1e3a5f] text-[#f97316]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#0a0f1a]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5f6b80]">{description}</p>
              </motion.div>
            ))}
          </motion.div>
          <div className="rounded-full bg-[#0b1628] px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.2em] text-white">
            🎁 THE PERFECT GIFT FOR EVERY OCCASION
          </div>
        </div>
      </div>
    </section>
  );
}
