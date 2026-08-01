"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

type RetailService = { label: string; src: string };

const services: RetailService[] = [
  { label: "Office Branding", src: "/retail/office-branding.jpg" },
  { label: "Wall Graphics", src: "/retail/wall-graphics.jpg" },
  { label: "Glass Branding", src: "/retail/glass-branding.jpg" },
  { label: "Reception Branding", src: "/retail/reception-branding.jpg" },
  { label: "Retail Branding", src: "/retail/retail-branding.jpg" },
  { label: "Showroom Branding", src: "/retail/showroom-branding.jpg" },
  { label: "Vehicle Branding", src: "/retail/vehicle-branding.jpg" },
  { label: "Mall Branding", src: "/retail/mall-branding.jpg" },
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

export default function RetailBranding() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section aria-label="Retail and Store Branding" className="bg-[#f8f9fb] py-24 text-[#0a0f1a]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div ref={ref} className="space-y-8">
          <div className="max-w-2xl">
            <p className="text-[1.05rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">// Retail & Store Branding</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0f1a] md:text-4xl">RETAIL & STORE BRANDING</h2>
          </div>
          <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={containerVariants} className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {services.map((service) => (
              <motion.div key={service.label} variants={itemVariants} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: RetailService }) {
  const [imageError, setImageError] = useState(false);

  return (
    <>
      {!imageError ? (
        <Image src={service.src} alt={service.label} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" onError={() => setImageError(true)} />
      ) : (
        <div className="flex h-full items-center justify-center bg-[#1a2a42] p-4 text-center text-xs font-medium text-white">{service.label}</div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute bottom-3 left-3 text-sm font-semibold text-white">{service.label}</div>
    </>
  );
}
