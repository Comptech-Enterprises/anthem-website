import Image from "next/image";
import AuthorCard, { AuthorPhoto } from "./AuthorCard";
import BlogBackdrop from "./BlogBackdrop";
import BlogBreadcrumbs from "./BlogBreadcrumbs";
import BlogMobileCta from "./BlogMobileCta";
import BlogRow from "./BlogRow";
import BlogToc from "./BlogToc";
import ShareButton from "./ShareButton";
import ContactForm from "../ContactForm";
import { formatDate, posts } from "@/data/blog";
import type { BlogPost } from "@/data/blog/types";

const FORM_ID = "blog-form";

export default function BlogArticle({ post }: { post: BlogPost }) {
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 4);

  return (
    <div className="relative pb-28 pt-40 sm:pt-44">
      <BlogBackdrop />
      <BlogBreadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
      <BlogMobileCta formId={FORM_ID} />

      <article>
        <header className="mx-auto max-w-[1045px] px-6 sm:px-10">
          <h1 className="font-display text-[34px] font-medium leading-[1.12] tracking-[-0.03em] md:text-[54px]">
            {post.title}
          </h1>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-body text-sm text-muted">
              <AuthorPhoto author={post.author} size={44} />
              <div>
                <p>
                  <span className="font-medium text-foreground">By {post.author.name}</span>, {post.author.role}
                </p>
                <p className="mt-1 text-xs sm:text-sm">
                  Last updated: <time dateTime={post.dateModified}>{formatDate(post.dateModified)}</time>
                  <span aria-hidden> · </span>
                  {post.readingMinutes} min read
                </p>
              </div>
            </div>
            <ShareButton title={post.title} />
          </div>
        </header>

        <div className="mx-auto mt-10 max-w-[1323px] px-6 sm:px-10">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            width={post.cover.width}
            height={post.cover.height}
            sizes="(min-width: 1323px) 1243px, 100vw"
            priority
            className="h-auto w-full rounded-2xl border border-border sm:rounded-[32px]"
          />
        </div>

        {/* Contents on the left, article in the middle, form on the right (wide screens) */}
        <div className="mx-auto mt-14 grid max-w-[1440px] grid-cols-1 gap-10 px-6 sm:px-10 xl:grid-cols-[230px_minmax(0,1fr)_300px] xl:gap-12">
          <div className="mx-auto w-full max-w-[965px]">
            <BlogToc toc={post.toc} />
          </div>

          <div className="mx-auto w-full min-w-0 max-w-[965px]">
            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.intro + post.body }} />
            <section aria-labelledby="faq" className="blog-prose mt-14">
              <h2 id="faq">Frequently asked questions</h2>
              {post.faqs.map(({ q, a }) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p className="mt-3" dangerouslySetInnerHTML={{ __html: a }} />
                </div>
              ))}
            </section>
            <section aria-labelledby="work-with-anthem" className="blog-prose mt-14">
              <h2 id="work-with-anthem">Work with Anthem</h2>
              <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.cta }} />
            </section>
            <ul aria-label="Topics" className="mt-14 flex flex-wrap gap-2 border-t border-border pt-8">
              {post.keywords.map((tag) => (
                <li key={tag} className="rounded-full bg-surface-3 px-3 py-1 font-body text-xs text-muted">{tag}</li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-[965px]">
            <AuthorCard author={post.author} />
            <div
              id={FORM_ID}
              className="rounded-3xl border border-white/[0.1] bg-white/[0.04] p-6 sm:p-8 xl:sticky xl:top-28 xl:max-h-[calc(100vh-8rem)] xl:overflow-y-auto xl:p-5"
            >
              <p className="mb-4 font-display text-lg font-semibold leading-snug">Talk to the Anthem team</p>
              <ContactForm leadSource="Anthem Website - Blog" compact />
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <aside aria-label="More posts" className="mx-auto mt-24 max-w-[1440px] px-6 sm:px-10">
          <h2 className="mb-8 font-display text-[34px] font-medium tracking-[-0.02em]">More posts</h2>
          <div className="grid gap-y-12">
            {more.map((p) => (
              <BlogRow key={p.slug} post={p} />
            ))}
          </div>
        </aside>
      )}
    </div>
  );
}
