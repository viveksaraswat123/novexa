"use client";

import { motion } from "framer-motion";
import { Boxes, Globe2, Users, FileText, Network, ArrowLeftRight, Check } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  {
    icon: Boxes,
    title: "Procurement Solutions",
    body: "End-to-end buying managed by people who answer for the result - from requirement to delivered goods.",
    includes: ["Requirement scoping & specs", "Supplier shortlisting", "Order management & tracking"],
  },
  {
    icon: Globe2,
    title: "Global Sourcing",
    body: "We find the right supplier in the right country - vetted on the ground, not pulled from a directory.",
    includes: ["Market & country selection", "Factory identification", "Physical verification & audits"],
  },
  {
    icon: Users,
    title: "Vendor Management",
    body: "One accountable point of contact across every supplier you work with, with performance held to account.",
    includes: ["Single relationship owner", "Performance scorecards", "Issue resolution & escalation"],
  },
  {
    icon: FileText,
    title: "Import–Export Consulting",
    body: "Duties, documentation and compliance handled cleanly, so customs is never the thing that derails a shipment.",
    includes: ["Landed-cost modelling", "Documentation & HS codes", "Regulatory compliance"],
  },
  {
    icon: Network,
    title: "Supply Chain Support",
    body: "Visibility and control from purchase order to delivery, with the leverage to fix problems before they reach you.",
    includes: ["Production monitoring", "Quality control & inspection", "Logistics coordination"],
  },
  {
    icon: ArrowLeftRight,
    title: "Trade Facilitation",
    body: "Smooth movement of goods across borders - freight, customs and last-mile, without the surprises.",
    includes: ["Freight & routing", "Customs clearance", "Last-mile delivery"],
  },
];

export function ServicesBody() {
  return (
    <main className="py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1200px] px-7">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
          className="mb-12 max-w-[600px]"
        >
          <span className="kicker blue">// Capabilities</span>
          <p className="mt-4 text-[17px] leading-relaxed text-[var(--color-muted)]">
            Six services, one accountable partner. Engage one or all - we plug into wherever your
            supply chain needs ownership.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
          {SERVICES.map(({ icon: Icon, title, body, includes }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease }}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white p-8 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[4px] hover:border-[#d7e0ee] hover:shadow-[0_24px_56px_rgba(16,49,90,.12)]"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--color-orange)] to-[var(--color-orange-deep)] transition-transform duration-[450ms] group-hover:scale-x-100" />
              <div className="mb-5 grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[var(--color-blue-100)] text-[var(--color-blue)] transition-colors duration-300 group-hover:bg-[var(--color-blue)] group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <h2 className="heading text-[21px] text-[var(--color-blue-deep)]">{title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-muted)]">{body}</p>
              <ul className="mt-5 space-y-2 border-t border-[var(--color-line)] pt-5">
                {includes.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 text-[14px] text-[var(--color-ink)]">
                    <Check className="h-4 w-4 shrink-0 text-[var(--color-orange-deep)]" strokeWidth={2.2} />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
