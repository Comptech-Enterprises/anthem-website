import { formatDate } from "@/data/blog";
import type { BlogPost } from "@/data/blog/types";

export default function BlogMeta({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-2 font-body text-[13px] text-muted">
      <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
      <span aria-hidden>·</span>
      <span>{post.readingMinutes} min read</span>
    </div>
  );
}
