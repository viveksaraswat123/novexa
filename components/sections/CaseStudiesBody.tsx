"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingDown, Clock, ShieldCheck } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const FEATURED = {
  tag: "Electronics · UAE",
  metric: "−22%",
  metricLabel: "landed cost",
  title: "Cut landed cost 22% on a 12-SKU electronics order - with QC the buyer finally trusted.",
  body: "A UAE importer was juggling three unreliable suppliers and absorbing quality failures on arrival. We consolidated sourcing into one verified corridor, ran pre-shipment inspections on every batch, and renegotiated terms - cutting cost while raising on-time delivery to 98%.",
  stats: [
    ["−22%", "Landed cost"],
    ["98%", "On-time delivery"],
    ["3 → 1", "Suppliers consolidated"],
  ],
};

const CASES = [
  {
    tag: "Textiles · Germany",
    icon: Clock,
    metric: "11 days",
    metricLabel: "to verified shortlist",
    title: "Vetted-supplier shortlist for a home-textiles range in under two weeks.",
  },
  {
    tag: "Industrial · USA",
    icon: ShieldCheck,
    metric: "0",
    metricLabel: "customs holds",
    title: "Heavy machinery imported with clean documentation and zero clearance delays.",
  },
  {
    tag: "Consumer Goods · India",
    icon: TrendingDown,
    metric: "−18%",
    metricLabel: "unit cost",
    title: "Re-sourced a kitchenware line, protecting margin without dropping quality.",
  },
  {
    tag: "Automotive · Mexico",
    icon: ShieldCheck,
    metric: "100%",
    metricLabel: "fitment accuracy",
    title: "Aftermarket parts sourced to standard with full traceability per batch.",
  },
];

function Reveal({ children, i = 0 }: { children: React.ReactNode; i?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: i * 0.07, ease }}
    >
      {children}
    </motion.div>
  );
}

export function CaseStudiesBody() {
  return (
    <main className="py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1200px] px-7">
        {/* featured */}
        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-[var(--color-line)] bg-[var(--color-line)] lg:grid-cols-[1fr_.8fr]">
            <div className="bg-[var(--color-navy)] p-9 text-white sm:p-12">
              <div className="font-[family-name:var(--font-mono)] text-[11.5px] uppercase tracking-[0.12em] text-[var(--color-orange)]">
                {FEATURED.tag}
              </div>
              <h2 className="heading mt-5 text-[clamp(24px,3vw,36px)] text-white">{FEATURED.title}</h2>
              <p className="mt-5 max-w-[520px] text-[15.5px] leading-relaxed text-[rgba(233,238,247,.74)]">
                {FEATURED.body}
              </p>
            </div>
            <div className="grid bg-white">
              {FEATURED.stats.map(([n, l], idx) => (
                <div
                  key={l}
                  className={`flex flex-col justify-center p-8 ${idx > 0 ? "border-t border-[var(--color-line)]" : ""}`}
                >
                  <div className="tnum heading text-[clamp(32px,4vw,48px)] text-[var(--color-blue)]">{n}</div>
                  <div className="mt-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-muted)]">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* grid */}
        <div className="mt-[18px] grid grid-cols-1 gap-[18px] md:grid-cols-2">
          {CASES.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} i={i}>
                <a
                  href="#"
                  className="group block h-full overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white p-8 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[4px] hover:border-[#d7e0ee] hover:shadow-[0_24px_56px_rgba(16,49,90,.12)]"
                >
                  <div className="flex items-start justify-between">
                    <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--color-orange-deep)]">
                      {c.tag}
                    </div>
                    <Icon className="h-5 w-5 text-[var(--color-blue-int)]" strokeWidth={1.6} />
                  </div>
                  <div className="mt-6 flex items-baseline gap-3">
                    <span className="tnum heading text-[clamp(30px,3.6vw,44px)] text-[var(--color-blue)]">{c.metric}</span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      {c.metricLabel}
                    </span>
                  </div>
                  <h3 className="heading mt-4 text-[18px] leading-snug text-[var(--color-blue-deep)]">{c.title}</h3>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11.5px] uppercase tracking-[0.1em] text-[var(--color-blue-int)] transition-colors group-hover:text-[var(--color-orange-deep)]">
                    Read the story <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal i={2}>
          <p className="mt-10 max-w-[520px] font-[family-name:var(--font-mono)] text-[12px] leading-relaxed tracking-[0.04em] text-[var(--color-muted)]">
            Figures shown are illustrative placeholders - replace with the client&apos;s real, verified
            outcomes before launch.
          </p>
        </Reveal>
      </div>
    </main>
  );
}
