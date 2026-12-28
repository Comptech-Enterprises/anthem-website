import Image from "next/image";
import type { BlogAuthor } from "@/data/blog/types";

export function AuthorPhoto({ author, size }: { author: BlogAuthor; size: number }) {
  return (
    <Image
      src={author.photo}
      alt={`${author.name}, ${author.role}`}
      width={size}
      height={size}
      className="shrink-0 rounded-full"
      style={{ width: size, height: size }}
    />
  );
}

function AuthorName({ author }: { author: BlogAuthor }) {
  return (
    <div className="flex items-center gap-4">
      <AuthorPhoto author={author} size={64} />
      <div>
        <p className="font-display text-base font-semibold">{author.name}</p>
        <p className="font-body text-xs text-muted">{author.role}</p>
      </div>
    </div>
  );
}

function LinkedInLink({ author }: { author: BlogAuthor }) {
  return (
    <a
      href={author.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${author.name} on LinkedIn`}
      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-surface-3 px-3 py-2 font-body text-xs text-foreground transition-colors hover:bg-accent hover:text-black"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
        <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z" />
      </svg>
      LinkedIn
    </a>
  );
}

/** Short card beside the article. Wide screens only: below `xl` it would repeat AuthorAbout. */
export default function AuthorCard({ author }: { author: BlogAuthor }) {
  return (
    <section aria-label="Author" className="mb-10 hidden xl:block">
      <AuthorName author={author} />
      <p className="mt-4 font-body text-sm leading-relaxed text-muted">{author.bio}</p>
      <LinkedInLink author={author} />
    </section>
  );
}

/** Full introduction shown after the article. */
export function AuthorAbout({ author }: { author: BlogAuthor }) {
  return (
    <section aria-label="About the author" className="mt-14 rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <p className="mb-5 font-body text-xs font-bold uppercase tracking-[0.14em] text-accent">About the author</p>
      <AuthorName author={author} />
      <p className="mt-5 font-body leading-relaxed text-foreground">{author.bio}</p>
      {author.about.map((text) => (
        <p key={text} className="mt-4 font-body text-[15px] leading-relaxed text-muted">{text}</p>
      ))}
      <LinkedInLink author={author} />
    </section>
  );
}
