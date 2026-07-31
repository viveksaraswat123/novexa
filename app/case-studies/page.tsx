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
    "Brands we've delivered for - retail branding, POSM, printing, corporate gifting and event activations for Kohler, Adani, NDTV, Muthoot Group and more.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        kicker="// Case Studies"
        title="Brands that trust us to execute."
        subtitle="A selection of the work we've delivered across branding, printing, POSM, corporate gifting and event activations."
      />
      <CaseStudiesBody />
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
