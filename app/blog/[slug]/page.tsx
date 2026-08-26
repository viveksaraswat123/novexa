import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { getAllPostsMeta, getPostBySlug } from "@/lib/blog";

const SITE = "https://novexa-global.in";

export function generateStaticParams() {
  return getAllPostsMeta().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `${SITE}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${SITE}/blog/${post.slug}`,
      publishedTime: post.date,
    },
  };
}

function formatDate(date: string) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Novexa Global Pvt Ltd" },
    publisher: { "@type": "Organization", name: "Novexa Global Pvt Ltd" },
  };

  return (
    <>
      <Navbar />
      <main className="pb-[clamp(48px,7vw,88px)] pt-[132px] sm:pt-[148px] lg:pt-[168px]">
        <article className="mx-auto max-w-[760px] px-7">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>

          <span className="mt-6 block text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-orange-deep)]">
            {post.category}
          </span>
          <h1 className="heading mt-3 text-[clamp(26px,3.6vw,40px)] text-[var(--color-blue-deep)]">
            {post.title}
          </h1>
          <p className="mt-3 text-[13.5px] text-[var(--color-muted)]">{formatDate(post.date)}</p>

          <div
            className="prose-blog mt-8"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </article>
      </main>
      <ContactCTA />
      <Footer />
      <FloatingWhatsApp />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </>
  );
}
