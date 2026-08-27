"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ShoppingCart,
  Printer,
  Building2,
  MonitorPlay,
  ShoppingBag,
  LayoutGrid,
  Megaphone,
  UsersRound,
  Gift,
  Check,
} from "lucide-react";

/** Verifies an image URL actually loads before rendering it in the grid. */
function useLoadableImages(srcs: string[]) {
  const [loaded, setLoaded] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    const found: string[] = [];
    srcs.forEach((src) => {
      const img = new window.Image();
      img.onload = () => {
        if (cancelled) return;
        found.push(src);
        setLoaded([...found]);
      };
      img.src = src;
    });
    return () => {
      cancelled = true;
    };
  }, [srcs]);

  return srcs.filter((s) => loaded.includes(s));
}

function ServiceImageGrid({ images, title }: { images: string[]; title: string }) {
  const loaded = useLoadableImages(images);
  if (loaded.length === 0) return null;

  return (
    <div
      className="grid gap-3"
      style={{ gridTemplateColumns: `repeat(${loaded.length}, minmax(0, 1fr))` }}
    >
      {loaded.map((src, i) => (
        <div
          key={src}
          className="group/img relative aspect-square overflow-hidden rounded-xl border border-[var(--color-line)]"
        >
          <Image
            src={src}
            alt={`${title} example ${i + 1}`}
            fill
            sizes="(max-width: 768px) 30vw, 320px"
            className="object-cover transition-transform duration-300 ease-out group-hover/img:scale-125"
          />
        </div>
      ))}
    </div>
  );
}

export const SERVICES = [
  {
    icon: ShoppingCart,
    slug: "posm-solutions",
    title: "POSM Solutions",
    body: "Point-of-sale materials designed and manufactured to convert footfall, from single outlets to national chains.",
    includes: ["Counter-top & floor display units", "Acrylic, metal & MDF displays", "Standees, canopies & racks"],
    pairsWith: ["retail-indoor-outdoor-branding", "custom-display-units", "printing-packaging", "events-activations"],
    images: ["/posm/counter-top.png", "/posm/acrylic-display.png", "/posm/mdf-display.png"],
  },
  {
    icon: Printer,
    slug: "printing-packaging",
    title: "Printing & Packaging",
    body: "Premium print production for every touchpoint, from brochures to retail-ready packaging.",
    includes: ["Brochures, flyers & catalogues", "Labels & packaging boxes", "Visiting cards & promo material"],
    pairsWith: ["posm-solutions", "corporate-gifting", "retail-indoor-outdoor-branding", "brand-partnerships"],
    images: ["/printing/brochures.jpg", "/printing/flyers.png", "/printing/packaging-boxes.jpg"],
  },
  {
    icon: Building2,
    slug: "retail-indoor-outdoor-branding",
    title: "Retail, Indoor & Outdoor Branding",
    body: "Office, showroom, mall and vehicle branding that puts your identity in front of the people who matter.",
    includes: ["Office & reception branding", "Showroom & mall branding", "Wall graphics & glass branding"],
    pairsWith: ["posm-solutions", "custom-display-units", "printing-packaging", "events-activations"],
    images: ["/retail/office-branding.jpg", "/retail/showroom-branding.png", "/retail/mall-branding.jpg"],
  },
  {
    icon: MonitorPlay,
    slug: "custom-display-units",
    title: "Custom Display Units",
    body: "Bespoke display and fixture design for brands that need something off the standard catalogue.",
    includes: ["Concept design & prototyping", "Material selection & fabrication", "On-site assembly & finishing"],
    pairsWith: ["posm-solutions", "retail-indoor-outdoor-branding", "events-activations", "printing-packaging"],
    images: ["/marketing/design-concept-sketch.png", "/marketing/material-selection.png", "/marketing/onsite-assembly.png"],
  },
  {
    icon: ShoppingBag,
    slug: "influencer-marketing",
    title: "Influencer Marketing & Campaigns",
    body: "Creator partnerships that put your brand in front of the right audience, backed by clear reporting.",
    includes: ["Creator sourcing & vetting", "Campaign planning & briefs", "Performance tracking & reporting"],
    pairsWith: ["social-strategy-content", "events-activations", "orm", "brand-partnerships"],
    images: ["/marketing/influencer-content.png", "/marketing/Influencer1.webp", "/marketing/social-planning.png"],
  },
  {
    icon: LayoutGrid,
    slug: "events-activations",
    title: "Event & Campaign Activations",
    body: "Product launches, road shows and mall activations planned and executed end to end.",
    includes: ["Product launches", "Road shows & mall activations", "Exhibition stalls & corporate events"],
    pairsWith: ["posm-solutions", "retail-indoor-outdoor-branding", "influencer-marketing", "corporate-gifting"],
    images: ["/events/product-launch.jpg", "/events/exhibition.jpg", "/events/road-shows.jpg"],
  },
  {
    icon: Printer,
    slug: "brand-partnerships",
    title: "Brand Partnerships & Collaborations",
    body: "Co-branded initiatives and strategic tie-ups that expand your reach without diluting your identity.",
    includes: ["Partner identification", "Co-branded campaign design", "Contract & execution support"],
    pairsWith: ["influencer-marketing", "events-activations", "social-strategy-content", "printing-packaging"],
    images: ["/marketing/partner-identification.png", "/marketing/cobranded-campaign.png", "/marketing/partnership-signing.png"],
  },
  {
    icon: UsersRound,
    slug: "social-strategy-content",
    title: "Social Strategy & Content Creation",
    body: "A content engine built around your brand voice, planned and produced for consistent output.",
    includes: ["Content calendars & strategy", "Photo & video production", "Copywriting & captions"],
    pairsWith: ["influencer-marketing", "orm", "brand-partnerships", "events-activations"],
    images: ["/marketing/content-calendar.png", "/marketing/social-content-shoot.png", "/marketing/copywriting-desk.png"],
  },
  {
    icon: Megaphone,
    slug: "orm",
    title: "Online Reputation Management",
    body: "Active monitoring and response so your brand's online presence stays accurate and trustworthy.",
    includes: ["Review & mention monitoring", "Response management", "Sentiment reporting"],
    pairsWith: ["social-strategy-content", "influencer-marketing", "brand-partnerships"],
    images: ["/marketing/orm-dashboard.png", "/marketing/review-response.png", "/marketing/sentiment-report.png"],
  },
  {
    icon: Gift,
    slug: "corporate-gifting",
    title: "Corporate Gifting",
    body: "Premium, branded gifting that leaves a lasting impression on clients, partners and teams.",
    includes: ["Custom-branded merchandise", "Festive & milestone gifting", "Employee & client recognition"],
    pairsWith: ["printing-packaging", "events-activations", "posm-solutions", "retail-indoor-outdoor-branding"],
    images: ["/gifting/corporate-hampers.png", "/gifting/branded-merchandise.png", "/gifting/gift-presentation.png"],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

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
          <span className="kicker blue">Capabilities</span>
          <p className="mt-4 text-[17px] leading-relaxed text-[var(--color-muted)]">
            Ten services, one accountable partner - engage one, or hand us the entire brand
            execution.
          </p>
        </motion.div>

        <div id="all" className="grid grid-cols-1 gap-[18px]">
          {SERVICES.map(({ icon: Icon, slug, title, body, includes, images }, i) => (
            <motion.div
              key={title}
              id={slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.06, ease }}
              className="group relative scroll-mt-28 overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white p-8 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[4px] hover:border-[#d7e0ee] hover:shadow-[0_24px_56px_rgba(16,49,90,.12)] sm:p-10"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--color-orange)] to-[var(--color-orange-deep)] transition-transform duration-[450ms] group-hover:scale-x-100" />
              <div className={`grid gap-8 ${images && images.length > 0 ? "lg:grid-cols-[0.9fr_1.3fr] lg:items-center" : ""}`}>
                <div>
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
                </div>
                {images && images.length > 0 && <ServiceImageGrid images={images} title={title} />}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
