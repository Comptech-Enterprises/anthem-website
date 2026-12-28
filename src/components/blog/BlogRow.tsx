import Image from "next/image";
import Link from "next/link";
import BlogMeta from "./BlogMeta";
import type { BlogPost } from "@/data/blog/types";

export function ReadButton({ slug }: { slug: string }) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="inline-flex w-fit items-center rounded-full bg-surface-3 px-5 py-3 font-body text-[15px] text-foreground transition-colors hover:bg-accent hover:text-black"
    >
      Read blog
    </Link>
  );
}

/** One post in a list: text on the left, cover on the right. */
export default function BlogRow({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-col-reverse gap-6 border-b border-border pb-9 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
      <div className="flex min-w-0 max-w-[760px] flex-col gap-6">
        <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.01em] lg:text-[28px]">
          <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-accent">{post.title}</Link>
        </h3>
        <p className="-mt-3 line-clamp-2 font-body text-base leading-relaxed text-muted">{post.excerpt}</p>
        <div className="flex flex-col gap-4">
          <BlogMeta post={post} />
          <ReadButton slug={post.slug} />
        </div>
      </div>
      <Link
        href={`/blog/${post.slug}`}
        aria-hidden
        tabIndex={-1}
        className="block w-full shrink-0 overflow-hidden rounded-2xl border border-border sm:w-[260px] md:w-[340px]"
      >
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          width={post.cover.width}
          height={post.cover.height}
          sizes="(min-width: 768px) 340px, (min-width: 640px) 260px, 100vw"
          className="h-auto w-full"
        />
      </Link>
    </div>
  );
}
