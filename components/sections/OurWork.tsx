"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";
import { SERVICES } from "@/components/sections/ServicesBody";

const ease = [0.22, 1, 0.36, 1] as const;

function WorkImage({ src, alt }: { src: string; alt: string }) {
  const [errored, setErrored] = useState(false);
  if (errored) {
    return <div className="h-full w-full bg-gradient-to-br from-[#1e3a5f] to-[#0a1628]" />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 33vw, 220px"
      className="object-cover"
      onError={() => setErrored(true)}
    />
  );
}

export default function OurWork() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];

  return (
    <section aria-label="Our Work" className="bg-[#f8f9fb] py-14 text-[#0a0f1a] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="space-y-8">
          <div className="max-w-2xl">
            <p className="text-[1.05rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">Our Work</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0f1a] md:text-4xl">
              Ten services, one accountable partner.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SERVICES.map(({ icon: Icon, slug, title }, i) => {
              const on = i === active;
              return (
                <button
                  key={slug}
                  onClick={() => setActive(i)}
                  className={[
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-medium transition-all duration-200",
                    on
                      ? "border-[#1e3a5f] bg-[#1e3a5f] text-white shadow-[0_6px_18px_rgba(30,58,95,.25)]"
                      : "border-[#e6ebf3] bg-white text-[#5b6477] hover:border-[#1e3a5f] hover:text-[#0a0f1a]",
                  ].join(" ")}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.7} />
                  {title}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="overflow-hidden rounded-2xl border border-[#e6ebf3] bg-white shadow-sm"
            >
              <div className="grid gap-6 p-8 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
                <div>
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-blue-100)] text-[var(--color-blue)]">
                    <service.icon className="h-7 w-7" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#0a0f1a]">{service.title}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#5f6b80]">{service.body}</p>
                  <ul className="mt-5 space-y-2">
                    {service.includes.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-[13.5px] text-[#0a0f1a]">
                        <Check className="h-4 w-4 shrink-0 text-[var(--color-orange-deep)]" strokeWidth={2.2} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`grid gap-3 ${service.images.length === 1 ? "grid-cols-1" : service.images.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}
                >
                  {service.images.map((src, i) => (
                    <div
                      key={src}
                      className={`relative overflow-hidden rounded-xl border border-[#e6ebf3] ${
                        service.images.length === 3 && i === 0 ? "col-span-2 aspect-[2/1] sm:col-span-1 sm:aspect-square" : "aspect-square"
                      }`}
                    >
                      <WorkImage src={src} alt={`${service.title} example ${i + 1}`} />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
