import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/layout/PageHero";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { getAllPostsMeta } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guidance on POSM, retail branding, printing, corporate gifting and event activations from the Novexa Global team.",
  alternates: { canonical: "/blog" },
};

function formatDate(date: string) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default function BlogPage() {
  const posts = getAllPostsMeta();

  return (
    <>
      <Navbar />
      <PageHero
        kicker=""
        title="Ideas on branding, POSM and execution."
        subtitle="Practical guidance from the Novexa Global team - drawn from real rollouts, not theory."
      />
      <main className="py-[clamp(48px,7vw,88px)]">
        <div className="mx-auto max-w-[1000px] px-7">
          {posts.length === 0 ? (
            <p className="text-[15px] text-[var(--color-muted)]">No posts yet - check back soon.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-2xl border border-[var(--color-line)] bg-white p-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[3px] hover:border-[#d7e0ee] hover:shadow-[0_24px_56px_rgba(16,49,90,.10)]"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-orange-deep)]">
                    {post.category}
                  </span>
                  <h2 className="heading mt-3 text-[19px] leading-snug text-[var(--color-blue-deep)]">
                    {post.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[var(--color-muted)]">
                    {post.description}
                  </p>
                  <span className="mt-5 text-[12.5px] text-[var(--color-muted)]">{formatDate(post.date)}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
