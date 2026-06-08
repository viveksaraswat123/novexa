"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Eye, Crosshair, Handshake } from "lucide-react";

const VALUES = [
  { icon: ShieldCheck, t: "Accountability", d: "We own the outcome -not just the introduction." },
  { icon: Eye, t: "Transparency", d: "Real landed costs, real inspection reports, no surprises." },
  { icon: Crosshair, t: "Precision", d: "Specs, samples and QC verified before you commit." },
  { icon: Handshake, t: "Partnership", d: "We operate as your team on the ground, long term." },
];

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function About() {
  return (
    <section id="about" className="py-[clamp(72px,11vw,140px)]">
      <div className="mx-auto max-w-[1200px] px-7">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          {/* narrative */}
          <motion.div variants={reveal} custom={0} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
            <span className="kicker blue">// Who We Are</span>
            <h2 className="heading mt-4 text-[clamp(28px,3.6vw,44px)] text-[var(--color-blue-deep)]">
              Building resilient supply chains through strategic sourcing and procurement excellence.
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-[var(--color-muted)]">
  Global sourcing is no longer just about finding manufacturers. It is about managing
  supplier risk, controlling quality, optimizing procurement decisions, and ensuring
  continuity across increasingly complex international supply chains.
</p>

<p className="mt-4 text-[17px] leading-relaxed text-[var(--color-muted)]">
  Novexa Global helps businesses navigate these challenges through supplier qualification,
  procurement governance, quality assurance, and end-to-end trade coordination. We provide
  the visibility, control, and accountability organizations need to source confidently,
  reduce operational risk, and build supply chains designed for long-term growth.
</p>

            <div className="mt-9 grid grid-cols-2 gap-6 border-t border-[var(--color-line)] pt-8">
              <div>
                <div className="kicker blue mb-2">Mission</div>
                <p className="text-[15px] leading-relaxed text-[var(--color-ink)]">
                  Make global sourcing as reliable as buying from down the street.
                </p>
              </div>
              <div>
                <div className="kicker blue mb-2">Vision</div>
                <p className="text-[15px] leading-relaxed text-[var(--color-ink)]">
                  A world where any business, of any size, can source globally with confidence.
                </p>
              </div>
            </div>
          </motion.div>

          {/* values */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 gap-[14px] sm:grid-cols-2"
          >
            {VALUES.map(({ icon: Icon, t, d }, i) => (
              <motion.div
                key={t}
                variants={reveal}
                custom={i}
                className="rounded-2xl border border-[var(--color-line)] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(16,49,90,.10)]"
              >
                <Icon className="h-6 w-6 text-[var(--color-orange)]" strokeWidth={1.6} />
                <h3 className="heading mt-4 text-[17px] text-[var(--color-blue-deep)]">{t}</h3>
                <p className="mt-2 text-[14px] leading-[1.5] text-[var(--color-muted)]">{d}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
