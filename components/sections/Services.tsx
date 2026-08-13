"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ShoppingCart, Building2, MonitorPlay, ShoppingBag, Gift, Printer, UsersRound, Megaphone, LayoutGrid } from "lucide-react";
import { useRef } from "react";

const services = [
  { icon: ShoppingCart, title: "POSM Solutions" },
  { icon: Printer, title: "Printing & Packaging" },
  { icon: Building2, title: "Retail, Indoor & Outdoor Branding" },
  { icon: MonitorPlay, title: "Custom Display Units" },
  { icon: ShoppingBag, title: "Influencer Marketing & Campaigns" },
  { icon: LayoutGrid, title: "Event & Campaign Activations" },
  { icon: Printer, title: "Brand Partnerships & Collaborations" },
  { icon: UsersRound, title: "Social Strategy & Content Creation" },
  { icon: Megaphone, title: "Online Reputation Management (ORM)" },
  { icon: Gift, title: "Corporate Gifting" },
];

function Card({
  icon: Icon,
  title,
  index,
  progress,
}: {
  icon: typeof ShoppingCart;
  title: string;
  index: number;
  progress: MotionValue<number>;
}) {
  // each card claims a slice of the pinned scroll progress
  const start = index / services.length;
  const end = start + 1 / services.length;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.85, 1]);
  const y = useTransform(progress, [start, end], [24, 0]);

  return (
    <motion.div
      style={{ opacity, scale, y }}
      className="rounded-xl border border-[#e6ebf3] bg-[#f8f9fb] p-3.5 text-center shadow-sm transition-shadow duration-300 hover:shadow-md sm:rounded-2xl sm:p-6"
    >
      <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full sm:h-14 sm:w-14 ${index % 2 === 0 ? "bg-[#1e3a5f] text-white" : "bg-[#f97316] text-white"}`}>
        <Icon className="h-4.5 w-4.5 sm:h-6 sm:w-6" />
      </div>
      <h3 className="mt-2.5 text-[12.5px] font-semibold leading-tight text-[#0a0f1a] sm:mt-4 sm:text-sm">{title}</h3>
    </motion.div>
  );
}

export default function Services() {
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="services" ref={pinRef} className="relative bg-white" style={{ height: "200vh" }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-y-auto overflow-x-hidden py-8 text-[#0a0f1a] sm:overflow-hidden sm:py-14 lg:py-20">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[1.05rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">Our Services</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#0a0f1a] sm:mt-4 sm:text-3xl md:text-4xl">
              From strategy to execution, we cover every touchpoint.
            </h2>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-5">
            {services.map(({ icon, title }, index) => (
              <Card key={title} icon={icon} title={title} index={index} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
