import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesBody } from "@/components/sections/ServicesBody";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Procurement, global sourcing, vendor management, import-export consulting, supply chain support and trade facilitation — one accountable partner across the whole chain.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        kicker="// Services"
        title="One accountable partner, across the whole chain."
        subtitle="Most sourcing fails in the gaps. Our services exist to close them — engage one, or hand us the entire flow from requirement to delivery."
      />
      <ServicesBody />
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
