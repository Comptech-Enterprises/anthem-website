import Image from "next/image";
import Link from "next/link";
import PageFAQ from "./PageFAQ";
import { formatDate } from "@/data/blog";
import type { BlogPost } from "@/data/blog/types";

function TocLinks({ toc }: { toc: BlogPost["toc"] }) {
  return (
    <ul className="space-y-3 font-body text-sm leading-snug">
      {toc.map(({ id, label }) => (
        <li key={id}>
          <a href={`#${id}`} className="text-muted transition-colors hover:text-accent">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function BlogArticle({ post }: { post: BlogPost }) {
  return (
    <>
      <article>
        <header className="container-x pb-10 pt-36 sm:pt-44">
          <nav aria-label="Breadcrumb" className="mb-6 font-body text-sm text-muted-2">
            <Link href="/" className="transition-colors hover:text-accent">Home</Link>
            <span className="mx-2" aria-hidden>/</span>
            <Link href="/blog" className="transition-colors hover:text-accent">Blog</Link>
          </nav>
          <h1 className="max-w-4xl font-display text-3xl font-bold leading-tight sm:text-5xl sm:leading-tight">
            {post.title}
          </h1>
          <p className="mt-6 font-body text-sm text-muted">
            By Anthem
            <span className="mx-2 text-muted-2" aria-hidden>·</span>
            <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
            <span className="mx-2 text-muted-2" aria-hidden>·</span>
            {post.readingMinutes} min read
          </p>
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            width={post.cover.width}
            height={post.cover.height}
            sizes="(max-width: 1280px) 92vw, 1232px"
            priority
            className="mt-10 h-auto w-full rounded-2xl border border-border sm:rounded-3xl"
          />
        </header>

        <div className="container-x grid gap-12 pb-20 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
          <div className="min-w-0">
            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.intro }} />
            <details className="my-10 rounded-2xl border border-border bg-surface p-5 lg:hidden">
              <summary className="cursor-pointer font-display font-semibold">On this page</summary>
              <nav aria-label="On this page" className="mt-5">
                <TocLinks toc={post.toc} />
              </nav>
            </details>
            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.body }} />
          </div>
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto border-l border-border pl-6">
              <p className="mb-5 font-display text-sm font-semibold">On this page</p>
              <TocLinks toc={post.toc} />
            </nav>
          </aside>
        </div>
      </article>

      <PageFAQ faqs={post.faqs} />

      <section id="work-with-anthem" className="border-t border-border py-20 sm:py-28">
        <div className="container-x">
          <h2 className="mb-6 font-display text-3xl font-bold sm:text-5xl">
            Work with <span className="text-gradient">Anthem</span>
          </h2>
          <div className="blog-prose max-w-3xl" dangerouslySetInnerHTML={{ __html: post.cta }} />
          <Link
            href="/contact"
            className="mt-10 inline-flex rounded-full bg-accent px-8 py-4 font-body text-sm font-medium text-black transition-opacity hover:opacity-90"
          >
            Brief the Anthem team
          </Link>
        </div>
      </section>
    </>
  );
}
