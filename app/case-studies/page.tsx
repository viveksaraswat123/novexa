import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/layout/PageHero";
import { CaseStudiesBody } from "@/components/sections/CaseStudiesBody";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Sourcing outcomes we can put numbers on - landed-cost reductions, on-time delivery, supplier consolidation and clean customs across electronics, textiles, industrial and automotive.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        kicker="// Case Studies"
        title="Outcomes we can put numbers on."
        subtitle="Selected work across sectors and regions - each led by the metric that mattered to the client."
      />
      <CaseStudiesBody />
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
