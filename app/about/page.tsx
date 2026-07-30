import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/layout/PageHero";
import { AboutBody } from "@/components/sections/AboutBody";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "About",
  description:
    "Novexa Global is the operations team behind your supply chain - vetting factories, verifying quality, negotiating terms and managing logistics across 18+ countries.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <PageHero
        kicker="// About Novexa"
        title="We're the operations team behind your supply chain."
        subtitle="Twelve years closing the gaps where cross-border sourcing usually breaks - between finding a supplier and trusting them, between a quote and the landed cost."
      />
      <AboutBody />
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
