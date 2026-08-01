"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

type PrintItem = {
  label: string;
  src: string;
};

const items: PrintItem[] = [
  { label: "Brochures", src: "/printing/brochures.jpg" },
  { label: "Flyers", src: "/printing/flyers.jpg" },
  { label: "Catalogues", src: "/printing/catalogues.jpg" },
  { label: "Posters", src: "/printing/posters.jpg" },
  { label: "Danglers", src: "/printing/danglers.jpg" },
  { label: "Stickers", src: "/printing/stickers.jpg" },
  { label: "Labels", src: "/printing/labels.jpg" },
  { label: "Packaging Boxes", src: "/printing/packaging-boxes.jpg" },
  { label: "Visiting Cards", src: "/printing/visiting-cards.jpg" },
  { label: "Promotional Materials", src: "/printing/promotional-materials.jpg" },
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

export default function PrintingSolutions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section aria-label="Printing Solutions" className="bg-[#f8f9fb] py-24 text-[#0a0f1a]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div ref={ref} className="space-y-8">
          <div className="max-w-2xl">
            <p className="text-[1.05rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">// Printing Solutions</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0f1a] md:text-4xl">Print that gets noticed.</h2>
          </div>
          <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={containerVariants} className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {items.map((item) => (
              <motion.div key={item.label} variants={itemVariants} className="overflow-hidden rounded-2xl border border-[#e6ebf3] bg-white shadow-sm">
                <ProductCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ item }: { item: PrintItem }) {
  const [imageError, setImageError] = useState(false);

  return (
    <>
      <div className="relative aspect-square w-full bg-[#1a2a42]">
        {!imageError ? (
          <Image src={item.src} alt={item.label} fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover" onError={() => setImageError(true)} />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#1a2a42] p-4 text-center text-xs font-medium text-white">{item.label}</div>
        )}
      </div>
      <div className="bg-white px-3 py-3 text-center text-sm font-semibold text-[#0a0f1a]">{item.label}</div>
    </>
  );
}
