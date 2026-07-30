"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Lightbulb, Printer, Target, ArrowRight, Globe, Mail, Phone, MapPin } from "lucide-react";

const features = [
  { title: "Innovative Branding", icon: Lightbulb },
  { title: "Quality Printing", icon: Printer },
  { title: "Creative Display Solutions", icon: Target },
];

const contactDetails = [
  { label: "www.novexa-global.in", icon: Globe },
  { label: "marketing@novexa-global.in", icon: Mail },
  { label: "+91 9818747929", icon: Phone },
  { label: "B-321, Plot No-4, Logix Technova, Sector-132, Noida-201304", icon: MapPin },
];

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-[#060c18] py-24 text-white sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.16),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(30,58,95,0.25),_transparent_35%)]" />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-4xl">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#4a7fa5]">// Novexa Global Pvt Ltd</p>
          <h1 className="mt-6 text-4xl font-black uppercase leading-[0.95] sm:text-5xl lg:text-7xl">
            <span className="block text-white">EXECUTING IDEAS</span>
            <span className="block text-[#f97316]">EXPANDING BRANDS</span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#f97316] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ea580c]">
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-[#1a2a42] bg-[#0b1628] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#2a4a6e] hover:bg-[#0f1e36]">
              Explore Our Services
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map(({ title, icon: Icon }) => (
              <div key={title} className="rounded-xl border border-[#1a2a42] bg-[#0b1628] p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1e3a5f] text-[#f97316]">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm font-semibold text-white">{title}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <div className="mt-16 rounded-2xl border border-[#1a2a42] bg-[#0b1628]/90 p-4 sm:p-6">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {contactDetails.map(({ label, icon: Icon }) => (
              <div key={label} className="flex items-start gap-3 rounded-xl border border-[#1a2a42] bg-[#0f1e36] px-4 py-3 text-sm text-[#8a9ab5]">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#f97316]" />
                <span className="leading-6">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
