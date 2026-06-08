"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MessageCircle, MapPin, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

const SERVICES = ["Global Sourcing", "Procurement", "Import–Export", "Supply Chain", "Vendor Mgmt", "Not sure yet"];
const REGIONS = ["India", "China", "Other Asia", "Middle East", "Europe", "Americas"];
const VOLUMES = ["Sample / trial", "1 container", "Multiple / recurring", "Not sure"];
const TIMELINES = ["ASAP", "1–3 months", "3–6 months", "Exploring"];

// TODO: replace with the client's real WhatsApp number
const WHATSAPP = "https://wa.me/910000000000?text=" + encodeURIComponent("Hi Novexa, I'd like to discuss sourcing for ");
// TODO: replace with the client's real office location
const MAP_SRC = "https://www.google.com/maps?q=Connaught+Place,+New+Delhi&output=embed";

type Data = {
  service: string;
  product: string;
  region: string;
  volume: string;
  timeline: string;
  name: string;
  company: string;
  email: string;
  phone: string;
};
const EMPTY: Data = { service: "", product: "", region: "", volume: "", timeline: "", name: "", company: "", email: "", phone: "" };

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={[
        "rounded-full border px-4 py-2.5 text-[14px] font-medium transition-all duration-200",
        active
          ? "border-[var(--color-blue)] bg-[var(--color-blue)] text-white"
          : "border-[var(--color-line)] bg-white text-[var(--color-muted)] hover:border-[var(--color-blue-int)] hover:text-[var(--color-ink)]",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

const inputCls =
  "h-12 w-full rounded-xl border border-[var(--color-line)] bg-white px-4 text-[15px] text-[var(--color-ink)] outline-none transition-colors placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-blue-int)] focus:ring-2 focus:ring-[var(--color-blue-int)]/30";

export function ContactBody() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>(EMPTY);
  const [sent, setSent] = useState(false);
  const set = (k: keyof Data, v: string) => setData((d) => ({ ...d, [k]: v }));

  const canNext = step === 0 ? !!data.service : step === 1 ? !!data.region : true;
  const canSend = !!data.name && /\S+@\S+\.\S+/.test(data.email);

  async function submit() {
    // Wire this to the FastAPI backend, e.g.:
    // await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/leads`, {
    //   method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
    // });
    setSent(true);
  }

  return (
    <main className="py-[clamp(56px,8vw,110px)]">
      <div className="mx-auto grid max-w-[1200px] gap-[18px] px-7 lg:grid-cols-[1.25fr_.85fr]">
        {/* ---------- form ---------- */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-white p-7 sm:p-10">
          {sent ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[var(--color-blue-100)] text-[var(--color-blue)]">
                <Check className="h-7 w-7" strokeWidth={2.2} />
              </div>
              <h2 className="heading mt-6 text-[24px] text-[var(--color-blue-deep)]">Request received.</h2>
              <p className="mx-auto mt-3 max-w-[380px] text-[15px] leading-relaxed text-[var(--color-muted)]">
                A sourcing specialist will get back to you within one business day. Want to talk now?
              </p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`${buttonVariants({ variant: "primary" })} mt-6`}>
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </motion.div>
          ) : (
            <>
              {/* progress */}
              <div className="mb-7">
                <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--color-muted)]">
                  <span>Step {step + 1} of 3</span>
                  <span>~40 seconds</span>
                </div>
                <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-[var(--color-line)]">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[var(--color-blue-int)] to-[var(--color-orange)]"
                    animate={{ width: `${((step + 1) / 3) * 100}%` }}
                    transition={{ duration: 0.4, ease }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3, ease }}
                >
                  {step === 0 && (
                    <div>
                      <h2 className="heading text-[22px] text-[var(--color-blue-deep)]">What do you need help with?</h2>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {SERVICES.map((s) => (
                          <Chip key={s} label={s} active={data.service === s} onClick={() => set("service", s)} />
                        ))}
                      </div>
                      <label className="mt-7 block text-[13px] font-medium text-[var(--color-muted)]">
                        What are you sourcing? (optional)
                      </label>
                      <input
                        className={`${inputCls} mt-2`}
                        placeholder="e.g. PCB assemblies, cotton apparel, CNC parts…"
                        value={data.product}
                        onChange={(e) => set("product", e.target.value)}
                      />
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-7">
                      <div>
                        <h2 className="heading text-[22px] text-[var(--color-blue-deep)]">Where and how much?</h2>
                        <label className="mt-5 block text-[13px] font-medium text-[var(--color-muted)]">Target market / origin</label>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {REGIONS.map((r) => (
                            <Chip key={r} label={r} active={data.region === r} onClick={() => set("region", r)} />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-[13px] font-medium text-[var(--color-muted)]">Order volume</label>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {VOLUMES.map((v) => (
                            <Chip key={v} label={v} active={data.volume === v} onClick={() => set("volume", v)} />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-[13px] font-medium text-[var(--color-muted)]">Timeline</label>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {TIMELINES.map((t) => (
                            <Chip key={t} label={t} active={data.timeline === t} onClick={() => set("timeline", t)} />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <h2 className="heading text-[22px] text-[var(--color-blue-deep)]">Where should we send your plan?</h2>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        <input className={inputCls} placeholder="Full name *" value={data.name} onChange={(e) => set("name", e.target.value)} />
                        <input className={inputCls} placeholder="Company" value={data.company} onChange={(e) => set("company", e.target.value)} />
                        <input className={inputCls} type="email" placeholder="Work email *" value={data.email} onChange={(e) => set("email", e.target.value)} />
                        <input className={inputCls} placeholder="Phone / WhatsApp" value={data.phone} onChange={(e) => set("phone", e.target.value)} />
                      </div>
                      <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.04em] text-[var(--color-muted)]">
                        YOUR DETAILS STAY PRIVATE · NO OBLIGATION
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* controls */}
              <div className="mt-8 flex items-center justify-between border-t border-[var(--color-line)] pt-6">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className={`inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)] ${step === 0 ? "invisible" : ""}`}
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>

                {step < 2 ? (
                  <button
                    disabled={!canNext}
                    onClick={() => setStep((s) => Math.min(2, s + 1))}
                    className={`${buttonVariants({ variant: "primary" })} disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    disabled={!canSend}
                    onClick={submit}
                    className={`${buttonVariants({ variant: "primary" })} disabled:cursor-not-allowed disabled:opacity-40`}
                  >
                    Get my Sourcing Plan <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* ---------- info + map ---------- */}
        <div className="flex flex-col gap-[18px]">
          <div className="rounded-3xl border border-[var(--color-line)] bg-white p-7">
            <span className="kicker blue">// Direct</span>
            <div className="mt-5 space-y-4">
              <a href="mailto:hello@novexa-global.in" className="flex items-center gap-3 text-[15px] text-[var(--color-ink)] hover:text-[var(--color-blue)]">
                <Mail className="h-[18px] w-[18px] text-[var(--color-blue-int)]" strokeWidth={1.7} /> hello@novexa-global.in
              </a>
              <a href="tel:+910000000000" className="flex items-center gap-3 text-[15px] text-[var(--color-ink)] hover:text-[var(--color-blue)]">
                <Phone className="h-[18px] w-[18px] text-[var(--color-blue-int)]" strokeWidth={1.7} /> +91 00000 00000
              </a>
              <div className="flex items-start gap-3 text-[15px] text-[var(--color-muted)]">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--color-blue-int)]" strokeWidth={1.7} />
                [Office address], India
              </div>
            </div>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`${buttonVariants({ variant: "primary" })} mt-6 w-full`}>
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[var(--color-line)] bg-white">
            <iframe
              title="Novexa Global office location"
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[260px] w-full border-0 grayscale-[.2]"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
