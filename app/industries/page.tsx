import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/layout/PageHero";
import { IndustryTabs } from "@/components/sections/IndustryTabs";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Category-specific sourcing for manufacturing, electronics, consumer goods, industrial equipment, textiles and automotive - each with its own suppliers, standards and failure points.",
};

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        kicker="// Industries"
        title="Category expertise, not generic sourcing."
        subtitle="Every sector has its own suppliers, standards and failure points. Pick yours to see how we source for it specifically."
      />
      <IndustryTabs />
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
