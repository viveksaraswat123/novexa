"use client";

import { motion } from "framer-motion";
import { Store, Layers, Printer, Gift, PartyPopper, LayoutGrid, Check } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  {
    icon: Store,
    title: "Retail & Store Branding",
    body: "Office, showroom, mall and vehicle branding that puts your identity in front of the people who matter.",
    includes: ["Office & reception branding", "Showroom & mall branding", "Wall graphics & glass branding"],
  },
  {
    icon: LayoutGrid,
    title: "POSM Manufacturing",
    body: "In-house design and manufacturing of point-of-sale materials, built to spec and shipped ready to install.",
    includes: ["Counter-top & floor display units", "Acrylic, metal & MDF displays", "Standees, canopies & racks"],
  },
  {
    icon: Printer,
    title: "Printing Solutions",
    body: "Brochures to packaging - premium print production with consistent quality at any volume.",
    includes: ["Brochures, flyers & catalogues", "Stickers, labels & packaging", "Visiting cards & promo material"],
  },
  {
    icon: PartyPopper,
    title: "Events & Activations",
    body: "Product launches, road shows and mall activations planned and executed end to end.",
    includes: ["Product launches", "Road shows & mall activations", "Exhibition stalls & corporate events"],
  },
  {
    icon: Gift,
    title: "Corporate Gifting",
    body: "Premium, branded gifting that leaves a lasting impression on clients, partners and teams.",
    includes: ["Custom-branded merchandise", "Festive & milestone gifting", "Employee & client recognition"],
  },
  {
    icon: Layers,
    title: "Custom Display Units",
    body: "Bespoke display and fixture design for brands that need something off the standard catalogue.",
    includes: ["Concept design & prototyping", "Material selection & fabrication", "PAN-India installation"],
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
            brand needs execution.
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
