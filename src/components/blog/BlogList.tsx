import BlogRow from "./BlogRow";
import { posts } from "@/data/blog";

export default function BlogList() {
  return (
    <section aria-label="All posts" className="mt-24 grid gap-y-12">
      {posts.map((post) => (
        <BlogRow key={post.slug} post={post} />
      ))}
    </section>
  );
}
