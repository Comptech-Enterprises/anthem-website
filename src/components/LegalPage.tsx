import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import BlogToc from "./blog/BlogToc";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollProgress from "./ScrollProgress";
import SmoothScroll from "./SmoothScroll";

type Heading = ReactElement<{ id?: string; children: string }, "h2">;

const isHeading = (node: ReactNode): node is Heading =>
  isValidElement<{ children?: ReactNode }>(node) && node.type === "h2" && typeof node.props.children === "string";

const toId = (label: string) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Page frame shared by the privacy policy and the terms and conditions. */
export default function LegalPage({
  title,
  highlight,
  updated,
  children,
}: {
  title: string;
  highlight: string;
  /** ISO date, for example 2026-12-30. */
  updated: string;
  /** Each plain-text h2 at the top level becomes an entry in the table of contents. */
  children: ReactNode;
}) {
  const updatedLabel = new Date(`${updated}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  const toc = Children.toArray(children)
    .filter(isHeading)
    .map(({ props }) => ({ id: toId(props.children), label: props.children }));
  const content = Children.map(children, (node) =>
    isHeading(node) ? cloneElement(node, { id: toId(node.props.children) }) : node,
  );

  return (
    <>
      <ScrollProgress />
      <SmoothScroll />
      <Navbar />
      <main className="container-x flex-1 pt-32 pb-24 sm:pt-40">
        {/* Contents on the left, text on the right (wide screens) */}
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-y-10 xl:max-w-[1046px] xl:grid-cols-[230px_minmax(0,1fr)] xl:gap-x-12">
          <header className="xl:col-start-2">
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {title} <span className="text-gradient">{highlight}</span>
            </h1>
            <p className="mt-4 font-body text-sm text-muted">
              Last updated: <time dateTime={updated}>{updatedLabel}</time>
            </p>
          </header>
          <div className="xl:col-start-1">
            <BlogToc toc={toc} />
          </div>
          <div className="blog-prose min-w-0">{content}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
