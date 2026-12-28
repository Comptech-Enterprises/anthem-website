import { formatDate } from "@/data/blog";
import type { BlogPost } from "@/data/blog/types";

export default function BlogMeta({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-2 font-body text-[13px] text-muted">
      <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
      <span aria-hidden>·</span>
      <span>{post.readingMinutes} min read</span>
      <span className="rounded-full bg-surface-3 px-2.5 py-0.5 text-xs text-foreground">{post.category}</span>
    </div>
  );
}
