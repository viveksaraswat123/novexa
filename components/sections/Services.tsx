"use client";

import { motion } from "framer-motion";
import { Boxes, Globe2, Users, FileText, Network, ArrowLeftRight, ArrowRight } from "lucide-react";

const SERVICES = [
  { icon: Boxes, title: "Procurement Solutions", body: "End-to-end buying, managed by people who answer for the result." },
  { icon: Globe2, title: "Global Sourcing", body: "Find the right supplier in the right country — vetted, not guessed." },
  { icon: Users, title: "Vendor Management", body: "One accountable point of contact across every supplier you use." },
  { icon: FileText, title: "Import–Export Consulting", body: "Duties, documentation and compliance, handled cleanly." },
  { icon: Network, title: "Supply Chain Support", body: "Visibility and control from purchase order to delivery." },
  { icon: ArrowLeftRight, title: "Trade Facilitation", body: "Smooth movement of goods across borders, without surprises." },
];

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Services() {
  return (
    <section id="services" className="py-[clamp(72px,11vw,140px)]">
      <div className="mx-auto max-w-[1200px] px-7">
        <div className="mb-[54px] max-w-[620px]">
          <span className="kicker blue">// What We Do</span>
          <h2 className="heading mt-4 text-[clamp(28px,3.6vw,46px)] text-[var(--color-blue-deep)]">
            One accountable partner, across the whole chain.
          </h2>
          <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-[var(--color-muted)]">
            Most sourcing fails in the gaps — between finding a supplier and trusting them, between a
            quote and the landed cost. We close them.
          </p>
        </div>

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map(({ icon: Icon, title, body }) => (
            <motion.a
              key={title}
              href="#contact"
              variants={item}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white p-[30px_26px_28px] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[5px] hover:border-[#d7e0ee] hover:shadow-[0_24px_56px_rgba(16,49,90,.13)]"
            >
              {/* orange route-line sweep */}
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--color-orange)] to-[var(--color-orange-deep)] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              <div className="mb-5 grid h-[42px] w-[42px] place-items-center rounded-[11px] bg-[var(--color-blue-100)] text-[var(--color-blue)] transition-colors duration-300 group-hover:bg-[var(--color-blue)] group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <h3 className="heading mb-[9px] text-[19px] text-[var(--color-blue-deep)]">{title}</h3>
              <p className="text-[14.5px] leading-[1.55] text-[var(--color-muted)]">{body}</p>
              <span className="mt-[18px] inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11.5px] uppercase tracking-[0.1em] text-[var(--color-blue-int)] transition-colors group-hover:text-[var(--color-orange-deep)]">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
