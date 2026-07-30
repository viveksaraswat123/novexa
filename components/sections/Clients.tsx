"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

type ClientLogo = {
  name: string;
  src: string;
};

const clients: ClientLogo[] = [
  { name: "Kohler", src: "/logos/kohler.png" },
  { name: "Globus Spirits", src: "/logos/globus-spirits.png" },
  { name: "Dish TV", src: "/logos/dish-tv.png" },
  { name: "NDTV", src: "/logos/ndtv.png" },
  { name: "News18 Hindi", src: "/logos/news18-hindi.png" },
  { name: "Sparsh Pearl", src: "/logos/sparsh-pearl.png" },
  { name: "The Muthoot Group", src: "/logos/muthoot-group.png" },
  { name: "BharatPe", src: "/logos/bharatpe.png" },
  { name: "Sonalika International", src: "/logos/sonalika-international.png" },
  { name: "Adani", src: "/logos/adani.png" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Clients() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section aria-label="Our Clients" className="bg-[#060c18] py-24 text-white">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#1e3050] to-transparent" />

        <div ref={ref} className="px-1 py-12 md:py-16">
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="space-y-8"
          >
            <div className="max-w-3xl">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.35em] text-[#4a7fa5]">
                // Our Clients
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Trusted by India&apos;s Leading Brands.
              </h2>
              <p className="mt-4 text-base leading-7 text-[#8a9ab5] md:text-lg">
                From FMCG giants to media houses — our work speaks across industries.
              </p>
            </div>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5"
            >
              {clients.map((client) => (
                <motion.div
                  key={client.name}
                  variants={itemVariants}
                  className="group aspect-[3/2] overflow-hidden rounded-xl border border-[#1a2a42] bg-[#0b1628] transition-all duration-300 hover:border-[#2a4a6e] hover:bg-[#0f1e36]"
                >
                  <ClientCard client={client} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#1e3050] to-transparent" />
      </div>
    </section>
  );
}

function ClientCard({ client }: { client: ClientLogo }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative flex h-full w-full items-center justify-center p-4">
      {!imageError ? (
        <Image
          src={client.src}
          alt={client.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
          className="object-contain p-4"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="text-center text-xs font-medium text-[#3a5a7a]">{client.name}</div>
      )}
    </div>
  );
}
