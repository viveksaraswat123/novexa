"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/Magnetic";

const WHATSAPP =
  "https://wa.me/919818747929?text=" +
  encodeURIComponent("Hi Novexa, I'd like to discuss branding and marketing solutions for ");

export function ContactCTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--color-navy)] py-[clamp(72px,11vw,140px)] text-center">
      {/* glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-30%] h-[760px] w-[760px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(35,75,133,.42), transparent 62%)" }}
      />
      {/* dotted network */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: "radial-gradient(rgba(159,182,214,.16) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000, transparent 75%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-[1200px] px-7"
      >
        <span className="kicker">// Start a Conversation</span>
        <h2 className="heading mx-auto mt-[18px] mb-[18px] max-w-[760px] text-[clamp(30px,4.4vw,52px)] text-white">
          Tell us what you need to source.
        </h2>
        <p className="mx-auto mb-8 max-w-[480px] text-[17px] leading-relaxed text-[rgba(233,238,247,.72)]">
          Get a tailored sourcing plan - suppliers, indicative pricing and timelines - for your
          product. We reply within one business day.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Magnetic>
            <Link href="/contact" className={`${buttonVariants({ variant: "primary" })} group`}>
              Get a Sourcing Plan
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "ghost" })}>
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>

        <p className="mt-5 font-[family-name:var(--font-mono)] text-[11.5px] tracking-[0.06em] text-[rgba(159,182,214,.7)]">
          ~40 SECONDS · YOUR DETAILS STAY PRIVATE · NO OBLIGATION
        </p>
      </motion.div>
    </section>
  );
}
