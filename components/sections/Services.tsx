"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import { SERVICES } from "@/components/sections/ServicesBody";

function Card({
  icon: Icon,
  title,
  slug,
  index,
  progress,
}: {
  icon: (typeof SERVICES)[number]["icon"];
  title: string;
  slug: string;
  index: number;
  progress: MotionValue<number>;
}) {
  // each card claims a slice of the pinned scroll progress
  const start = index / SERVICES.length;
  const end = start + 1 / SERVICES.length;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.85, 1]);
  const y = useTransform(progress, [start, end], [24, 0]);

  return (
    <motion.a
      href={`#our-work-${slug}`}
      onClick={(e) => {
        e.preventDefault();
        history.replaceState(null, "", `#our-work-${slug}`);
        document.getElementById("our-work")?.scrollIntoView({ behavior: "smooth" });
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }}
      style={{ opacity, scale, y }}
      className="block cursor-pointer rounded-xl border border-[#e6ebf3] bg-[#f8f9fb] p-3.5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#d7e0ee] hover:shadow-md sm:rounded-2xl sm:p-6"
    >
      <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full sm:h-14 sm:w-14 ${index % 2 === 0 ? "bg-[#1e3a5f] text-white" : "bg-[#f97316] text-white"}`}>
        <Icon className="h-4.5 w-4.5 sm:h-6 sm:w-6" />
      </div>
      <h3 className="mt-2.5 text-[12.5px] font-semibold leading-tight text-[#0a0f1a] sm:mt-4 sm:text-sm">{title}</h3>
    </motion.a>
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
            {SERVICES.map(({ icon, title, slug }, index) => (
              <Card key={slug} icon={icon} title={title} slug={slug} index={index} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
