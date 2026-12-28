import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import BlogArticle from "@/components/blog/BlogArticle";
import Footer from "@/components/Footer";
import { getPost, posts } from "@/data/blog";

const SITE = "https://theanthem.in";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Blog" };
  const { src: url, alt, width, height } = post.cover;
  return {
    title: { absolute: post.metaTitle },
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author.name, url: post.author.linkedin }],
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url: `${SITE}/blog/${slug}`,
      siteName: "Anthem",
      type: "article",
      locale: "en_IN",
      authors: [post.author.name],
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: [{ url, alt, width, height }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
      images: [url],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE}/blog/${slug}`;
  const org = { "@type": "Organization", name: "The Anthem", url: `${SITE}/` };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        headline: post.title,
        description: post.description,
        image: `${SITE}${post.cover.src}`,
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        author: {
          "@type": "Person",
          name: post.author.name,
          url: post.author.linkedin,
          jobTitle: post.author.role,
          description: post.author.about,
          image: `${SITE}${post.author.photo}`,
          sameAs: [post.author.linkedin],
          worksFor: org,
        },
        publisher: {
          ...org,
          logo: { "@type": "ImageObject", url: `${SITE}/logo.webp` },
        },
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", `${SITE}/`],
          ["Blog", `${SITE}/blog`],
          // The part before the colon, e.g. "Experiential Marketing vs Event Marketing".
          [post.title.split(":")[0], url],
        ].map(([name, item], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          // Answers may contain inline HTML for the page; schema gets plain text.
          acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="flex-1">
        <BlogArticle post={post} />
      </main>
      <Footer />
    </>
  );
}
