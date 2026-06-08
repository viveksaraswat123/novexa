"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Eye, Crosshair, Handshake } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;
const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.07, ease } }),
};

const STATS = [
  ["12+", "Years operating"],
  ["18+", "Countries served"],
  ["200+", "Vetted suppliers"],
  ["340+", "Projects delivered"],
];

const VALUES = [
  { icon: ShieldCheck, t: "Accountability", d: "We own the outcome - not just the introduction." },
  { icon: Eye, t: "Transparency", d: "Real landed costs, real inspection reports, no surprises." },
  { icon: Crosshair, t: "Precision", d: "Specs, samples and QC verified before you commit." },
  { icon: Handshake, t: "Partnership", d: "We operate as your team on the ground, long term." },
];

const LEADERS = [
  { initials: "AK", name: "[Founder Name]", role: "Founder & CEO", bio: "15+ years in cross-border sourcing and trade operations across Asia and the Gulf." },
  { initials: "RS", name: "[Name]", role: "Head of Sourcing", bio: "Leads supplier vetting, factory audits and quality assurance." },
  { initials: "MP", name: "[Name]", role: "Head of Trade & Logistics", bio: "Owns documentation, compliance and end-to-end delivery." },
];

const REGIONS = [
  { region: "Asia", places: "India · China · Vietnam · Bangladesh" },
  { region: "Middle East", places: "UAE · Saudi Arabia · Qatar" },
  { region: "Europe", places: "Germany · Netherlands · Poland" },
  { region: "Americas", places: "USA · Mexico · Brazil" },
];

function Block({ children, i = 0 }: { children: React.ReactNode; i?: number }) {
  return (
    <motion.div variants={reveal} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {children}
    </motion.div>
  );
}

export function AboutBody() {
  return (
    <main>
      {/* story + stats */}
      <section className="py-[clamp(64px,9vw,120px)]">
        <div className="mx-auto max-w-[1200px] px-7">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <Block>
              <span className="kicker blue">// Our Story</span>
              <h2 className="heading mt-4 text-[clamp(26px,3.2vw,40px)] text-[var(--color-blue-deep)]">
                Helping businesses navigate the complexity of global trade with confidence.
              </h2>
              <div className="mt-5 space-y-4 text-[16.5px] leading-relaxed text-[var(--color-muted)]">
                <p>
                  Novexa Global started with a simple observation: most businesses don&apos;t fail at
                  sourcing because they can&apos;t find a supplier - they fail in the gaps. Between a
                  promising quote and the real landed cost. Between a sample and the production run.
                  Between &quot;order placed&quot; and &quot;order delivered.&quot;
                </p>
                <p>
                  We exist to close those gaps. We act as our clients&apos; operations team on the
                  ground - vetting factories, verifying quality, negotiating terms and managing
                  logistics - so sourcing globally feels as safe and controlled as buying locally.
                </p>
              </div>
            </Block>

            <Block i={1}>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-line)]">
                {STATS.map(([n, l]) => (
                  <div key={l} className="bg-white p-7">
                    <div className="tnum heading text-[clamp(28px,3vw,38px)] text-[var(--color-blue)]">{n}</div>
                    <div className="mt-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </Block>
          </div>
        </div>
      </section>

      {/* mission / vision / values */}
      <section className="bg-white py-[clamp(64px,9vw,120px)]">
        <div className="mx-auto max-w-[1200px] px-7">
          <div className="grid gap-10 md:grid-cols-2">
            <Block>
              <div className="kicker blue mb-3">Mission</div>
              <p className="text-[19px] leading-relaxed text-[var(--color-ink)]">
               Enable organizations to build resilient, transparent, and scalable global supply chains through trusted sourcing and procurement expertise.
              </p>
            </Block>
            <Block i={1}>
              <div className="kicker blue mb-3">Vision</div>
              <p className="text-[19px] leading-relaxed text-[var(--color-ink)]">
                Become the most trusted strategic sourcing and procurement partner for businesses operating across international markets.
              </p>
            </Block>
          </div>

          <div className="mt-14">
            <Block>
              <span className="kicker blue">// What We Stand For</span>
            </Block>
            <div className="mt-6 grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map(({ icon: Icon, t, d }, i) => (
                <Block key={t} i={i}>
                  <div className="h-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-off)] p-6">
                    <Icon className="h-6 w-6 text-[var(--color-orange)]" strokeWidth={1.6} />
                    <h3 className="heading mt-4 text-[17px] text-[var(--color-blue-deep)]">{t}</h3>
                    <p className="mt-2 text-[14px] leading-[1.5] text-[var(--color-muted)]">{d}</p>
                  </div>
                </Block>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* leadership */}
      <section className="py-[clamp(64px,9vw,120px)]">
        <div className="mx-auto max-w-[1200px] px-7">
          <Block>
            <span className="kicker blue">// Leadership</span>
            <h2 className="heading mt-4 text-[clamp(26px,3.2vw,40px)] text-[var(--color-blue-deep)]">
              People who answer for the result.
            </h2>
          </Block>
          <div className="mt-10 grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {LEADERS.map((l, i) => (
              <Block key={l.role} i={i}>
                <div className="rounded-2xl border border-[var(--color-line)] bg-white p-7">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[var(--color-blue)] to-[var(--color-blue-int)] font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    {l.initials}
                  </div>
                  <h3 className="heading mt-5 text-[18px] text-[var(--color-blue-deep)]">{l.name}</h3>
                  <div className="font-[family-name:var(--font-mono)] text-[11.5px] uppercase tracking-[0.1em] text-[var(--color-orange-deep)]">
                    {l.role}
                  </div>
                  <p className="mt-3 text-[14.5px] leading-[1.55] text-[var(--color-muted)]">{l.bio}</p>
                </div>
              </Block>
            ))}
          </div>
        </div>
      </section>

      {/* global network */}
      <section className="bg-[var(--color-navy-2)] py-[clamp(64px,9vw,120px)] text-white">
        <div className="mx-auto max-w-[1200px] px-7">
          <Block>
            <span className="kicker">// Global Network</span>
            <h2 className="heading mt-4 max-w-[640px] text-[clamp(26px,3.2vw,40px)] text-white">
              A trusted sourcing network across key global manufacturing regions.
            </h2>
          </Block>
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {REGIONS.map((r, i) => (
              <Block key={r.region} i={i}>
                <div className="h-full bg-[var(--color-navy-2)] p-7">
                  <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--color-orange)]">
                    {r.region}
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-[rgba(233,238,247,.8)]">{r.places}</p>
                </div>
              </Block>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
