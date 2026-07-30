import { Navbar } from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import VisionMission from "@/components/sections/VisionMission";
import Services from "@/components/sections/Services";
import Clients from "@/components/sections/Clients";
import PrintingSolutions from "@/components/sections/PrintingSolutions";
import POSMSolutions from "@/components/sections/POSMSolutions";
import RetailBranding from "@/components/sections/RetailBranding";
import EventsActivations from "@/components/sections/EventsActivations";
import GiftingPromotion from "@/components/sections/GiftingPromotion";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <Services />
        <Clients />
        <PrintingSolutions />
        <POSMSolutions />
        <RetailBranding />
        <EventsActivations />
        <GiftingPromotion />
        <WhyChooseUs />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
