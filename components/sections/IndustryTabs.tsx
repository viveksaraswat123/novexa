"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Factory, Cpu, ShoppingBag, Cog, Shirt, Car, ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const INDUSTRIES = [
  {
    icon: Factory,
    name: "Manufacturing",
    overview: "Raw materials, components and finished goods sourced to spec, at volume, with quality you can audit.",
    challenges: ["Inconsistent material quality", "Capacity & lead-time risk", "Opaque true cost"],
    categories: ["Metals & alloys", "Plastics & polymers", "OEM components", "Sub-assemblies"],
  },
  {
    icon: Cpu,
    name: "Electronics",
    overview: "Components and finished electronics with rigorous QC and IP-aware supplier selection.",
    challenges: ["Counterfeit components", "Certification & compliance", "Rapid spec changes"],
    categories: ["PCBs & components", "Consumer electronics", "Cables & connectors", "Enclosures"],
  },
  {
    icon: ShoppingBag,
    name: "Consumer Goods",
    overview: "Fast-moving and durable consumer products sourced for margin, quality and on-shelf reliability.",
    challenges: ["MOQ vs. cash flow", "Packaging & branding", "Seasonal timing"],
    categories: ["Home & kitchen", "Personal care", "Packaging", "Promotional goods"],
  },
  {
    icon: Cog,
    name: "Industrial Equipment",
    overview: "Heavy and precision equipment sourced with verification, documentation and safe logistics.",
    challenges: ["Technical verification", "Spare-part continuity", "Heavy freight & customs"],
    categories: ["Machinery", "Tooling", "Spare parts", "Safety equipment"],
  },
  {
    icon: Shirt,
    name: "Textiles",
    overview: "Fabrics and garments sourced across leading textile corridors with sampling and QC built in.",
    challenges: ["Fabric & color consistency", "Ethical compliance", "Sampling cycles"],
    categories: ["Apparel", "Home textiles", "Fabrics & yarns", "Accessories"],
  },
  {
    icon: Car,
    name: "Automotive",
    overview: "Aftermarket and OEM automotive parts sourced to standard, with traceability end to end.",
    challenges: ["Standards & certification", "Fitment accuracy", "Traceability"],
    categories: ["Aftermarket parts", "Components", "Accessories", "Lubricants & fluids"],
  },
];

export function IndustryTabs() {
  const [active, setActive] = useState(0);
  const a = INDUSTRIES[active];
  const Icon = a.icon;

  return (
    <main className="py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1200px] px-7">
        {/* tabs */}
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES.map((ind, i) => {
            const TabIcon = ind.icon;
            const on = i === active;
            return (
              <button
                key={ind.name}
                onClick={() => setActive(i)}
                className={[
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-medium transition-all duration-200",
                  on
                    ? "border-[var(--color-blue)] bg-[var(--color-blue)] text-white shadow-[0_6px_18px_rgba(35,75,133,.25)]"
                    : "border-[var(--color-line)] bg-white text-[var(--color-muted)] hover:border-[var(--color-blue-int)] hover:text-[var(--color-ink)]",
                ].join(" ")}
              >
                <TabIcon className="h-4 w-4" strokeWidth={1.7} />
                {ind.name}
              </button>
            );
          })}
        </div>

        {/* panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease }}
            className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-[var(--color-line)] bg-[var(--color-line)] lg:grid-cols-[1.2fr_1fr]"
          >
            {/* left: overview + challenges */}
            <div className="bg-white p-8 sm:p-10">
              <div className="grid h-[52px] w-[52px] place-items-center rounded-2xl bg-[var(--color-blue-100)] text-[var(--color-blue)]">
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </div>
              <h2 className="heading mt-5 text-[clamp(24px,3vw,34px)] text-[var(--color-blue-deep)]">{a.name}</h2>
              <p className="mt-4 max-w-[480px] text-[16.5px] leading-relaxed text-[var(--color-muted)]">{a.overview}</p>

              <div className="mt-8">
                <div className="kicker blue mb-4">Common challenges we solve</div>
                <ul className="space-y-3">
                  {a.challenges.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-[15px] text-[var(--color-ink)]">
                      <span className="mt-2 h-[6px] w-[6px] shrink-0 rounded-full bg-[var(--color-orange)]" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* right: sample categories */}
            <div className="bg-[var(--color-navy-2)] p-8 text-white sm:p-10">
              <div className="kicker mb-5">Sample categories</div>
              <div className="grid grid-cols-1 gap-3">
                {a.categories.map((cat) => (
                  <div
                    key={cat}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[15px] transition-colors hover:border-white/25"
                  >
                    {cat}
                    <ArrowUpRight className="h-4 w-4 text-[var(--color-orange)]" />
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[13.5px] leading-relaxed text-[rgba(159,182,214,.85)]">
                Sourcing something not listed? We work across categories — tell us the product and
                target market.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
