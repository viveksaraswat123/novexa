"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { Rocket, Megaphone, Truck, ShoppingBag, Layout, Users } from "lucide-react";

const bulletItems = [
  { label: "Product Launch", icon: Rocket },
  { label: "Promotional Campaign", icon: Megaphone },
  { label: "Road Shows", icon: Truck },
  { label: "Mall Activation", icon: ShoppingBag },
  { label: "Exhibition Stall", icon: Layout },
  { label: "Corporate Events", icon: Users },
];

const images = [
  { label: "Product Launch", src: "/events/product-launch.jpg" },
  { label: "Exhibition Stall", src: "/events/exhibition.jpg" },
  { label: "Road Shows", src: "/events/road-shows.jpg" },
  { label: "Mall Activation", src: "/events/mall-activation.jpg" },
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

export default function EventsActivations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section aria-label="Events and Activations" className="bg-[#f8f9fb] py-24 text-[#0a0f1a]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div ref={ref} className="space-y-8">
          <div className="max-w-2xl">
            <p className="text-[1.05rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">// Events & Activations</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0f1a] md:text-4xl">EVENTS & ACTIVATIONS</h2>
          </div>
          <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={containerVariants} className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div variants={itemVariants} className="rounded-2xl border border-[#e6ebf3] bg-white p-8 shadow-sm">
              <div className="space-y-4">
                {bulletItems.map(({ label, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 rounded-xl border border-[#e6ebf3] bg-[#f8f9fb] px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f97316] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium text-[#0a0f1a]">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              {images.map((image) => (
                <div key={image.label} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e6ebf3] bg-white shadow-sm">
                  <Image src={image.src} alt={image.label} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 rounded-full bg-[#f97316] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">{image.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
          <motion.div variants={itemVariants} className="rounded-full border border-[#e6ebf3] bg-white px-6 py-4 text-center text-sm font-medium text-[#5f6b80] shadow-sm">
            <span className="mr-2 text-[#f97316]">✦</span> Engaging Audiences. Building Brands. Creating Impact.
          </motion.div>
        </div>
      </div>
    </section>
  );
}
