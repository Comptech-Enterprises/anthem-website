import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
import BlogBackdrop from "@/components/blog/BlogBackdrop";
import BlogBreadcrumbs from "@/components/blog/BlogBreadcrumbs";
import BlogList from "@/components/blog/BlogList";
import BlogMeta from "@/components/blog/BlogMeta";
import { ReadButton } from "@/components/blog/BlogRow";
import { posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and ideas from Anthem on experiential marketing, events, retail and creator campaigns in India.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const latest = posts[0];

  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="relative flex-1">
        <BlogBackdrop />
        <BlogBreadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
        <div className="mx-auto max-w-[1440px] px-6 pb-28 pt-44 sm:px-10 md:pt-52">
          <h1 className="sr-only">Anthem Blog</h1>
          <section className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-5xl font-medium leading-none tracking-[-0.03em] md:text-7xl">Latest</h2>
              <Link
                href={`/blog/${latest.slug}`}
                className="mt-8 block max-w-[560px] font-display text-[26px] font-medium leading-[1.2] tracking-[-0.02em] transition-colors hover:text-accent md:text-[36px]"
              >
                {latest.title}
              </Link>
              <p className="mt-5 line-clamp-3 max-w-[560px] font-body text-base leading-relaxed text-muted md:text-lg">
                {latest.excerpt}
              </p>
              <div className="mt-8 flex flex-col gap-5">
                <BlogMeta post={latest} />
                <ReadButton slug={latest.slug} />
              </div>
            </div>
            <Link
              href={`/blog/${latest.slug}`}
              className="order-first block overflow-hidden rounded-3xl border border-border md:order-none"
            >
              <Image
                src={latest.cover.src}
                alt={latest.cover.alt}
                width={latest.cover.width}
                height={latest.cover.height}
                sizes="(min-width: 768px) 50vw, 100vw"
                priority
                className="h-auto w-full"
              />
            </Link>
          </section>
          <BlogList />
        </div>
      </main>
      <Footer />
    </>
  );
}
