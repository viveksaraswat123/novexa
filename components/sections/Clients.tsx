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
    <section aria-label="Our Clients" className="bg-white py-14 text-[#0a0f1a] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div ref={ref} className="px-1">
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="space-y-8"
          >
            <div className="max-w-3xl">
              <p className="text-[1.05rem] font-semibold uppercase tracking-[0.35em] text-[#4a7fa5]">
                // Our Clients
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0f1a] md:text-4xl">
                Trusted by India&apos;s Leading Brands.
              </h2>
              <p className="mt-4 text-base leading-7 text-[#5f6b80] md:text-lg">
                From FMCG giants to media houses - our work speaks across industries.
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
                  className="group aspect-[3/2] overflow-hidden rounded-xl border border-[#e6ebf3] bg-[#f8f9fb] shadow-sm transition-all duration-300 hover:border-[#d7e0ee] hover:shadow-md"
                >
                  <ClientCard client={client} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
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
        <div className="text-center text-xs font-medium text-[#5b6477]">{client.name}</div>
      )}
    </div>
  );
}
