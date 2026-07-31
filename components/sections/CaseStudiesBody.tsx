"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type Client = { name: string; src: string; work: string };

const CLIENTS: Client[] = [
  { name: "Kohler", src: "/logos/kohler.png", work: "Retail & showroom branding" },
  { name: "Globus Spirits", src: "/logos/globus-spirits.png", work: "Corporate gifting" },
  { name: "Dish TV", src: "/logos/dish-tv.png", work: "Promotional merchandise" },
  { name: "NDTV", src: "/logos/ndtv.png", work: "Corporate & studio branding" },
  { name: "News18 Hindi", src: "/logos/news18-hindi.png", work: "Event branding" },
  { name: "Sparsh Pearl", src: "/logos/sparsh-pearl.png", work: "Retail branding" },
  { name: "The Muthoot Group", src: "/logos/muthoot-group.png", work: "PAN-India POSM rollout" },
  { name: "BharatPe", src: "/logos/bharatpe.png", work: "Promotional merchandise" },
  { name: "Sonalika International", src: "/logos/sonalika-international.png", work: "Dealer & outdoor branding" },
  { name: "Adani", src: "/logos/adani.png", work: "Event activation" },
];

function Reveal({ children, i = 0 }: { children: React.ReactNode; i?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: i * 0.05, ease }}
    >
      {children}
    </motion.div>
  );
}

function ClientLogo({ client }: { client: Client }) {
  const [imageError, setImageError] = useState(false);
  return (
    <div className="relative flex h-14 w-full items-center justify-center">
      {!imageError ? (
        <Image
          src={client.src}
          alt={client.name}
          fill
          sizes="(max-width: 768px) 40vw, 20vw"
          className="object-contain"
          onError={() => setImageError(true)}
        />
      ) : (
        <span className="heading text-[15px] text-[var(--color-blue-deep)]">{client.name}</span>
      )}
    </div>
  );
}

export function CaseStudiesBody() {
  return (
    <main className="py-[clamp(64px,9vw,120px)]">
      <div className="mx-auto max-w-[1200px] px-7">
        <Reveal>
          <span className="kicker blue">// Our Work</span>
          <p className="mt-4 max-w-[600px] text-[17px] leading-relaxed text-[var(--color-muted)]">
            A selection of the brands we&apos;ve delivered for, across branding, printing, POSM,
            corporate gifting and event activations.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {CLIENTS.map((c, i) => (
            <Reveal key={c.name} i={i}>
              <div className="group h-full rounded-2xl border border-[var(--color-line)] bg-white p-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[4px] hover:border-[#d7e0ee] hover:shadow-[0_24px_56px_rgba(16,49,90,.12)]">
                <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-off)] p-4">
                  <ClientLogo client={c} />
                </div>
                <div className="mt-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--color-orange-deep)]">
                  {c.work}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
