import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
import { formatDate, posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and ideas from Anthem on experiential marketing, events, retail and creator campaigns in India.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <section className="container-x pb-28 pt-36 sm:pt-44">
          <h1 className="mb-12 font-display text-4xl font-bold sm:text-6xl">
            The Anthem <span className="text-gradient">Blog</span>
          </h1>
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-colors hover:border-accent"
                >
                  <Image
                    src={post.cover.src}
                    alt={post.cover.alt}
                    width={post.cover.width}
                    height={post.cover.height}
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 400px"
                    priority
                    className="h-auto w-full"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-body text-xs text-muted">
                      <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
                      <span className="mx-2 text-muted-2" aria-hidden>·</span>
                      {post.readingMinutes} min read
                    </p>
                    <h2 className="mt-3 font-display text-xl font-semibold leading-snug transition-colors group-hover:text-accent">
                      {post.title}
                    </h2>
                    <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                      {post.description}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
