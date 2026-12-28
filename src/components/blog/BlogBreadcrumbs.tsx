import Link from "next/link";

/** Breadcrumb pill placed just under the fixed header. The last item is the current page. */
export default function BlogBreadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="absolute inset-x-0 top-26 z-30">
      <div className="container-x">
        <ol className="inline-flex max-w-full items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full border border-border bg-surface px-3.5 py-1.5 font-body text-xs text-muted">
          {items.map(({ label, href }, i) => (
            <li key={label} className={`flex items-center gap-1.5 ${href ? "shrink-0" : "min-w-0"}`}>
              {i > 0 && <span aria-hidden className="text-muted-2">›</span>}
              {href ? (
                <Link href={href} className="transition-colors hover:text-accent">{label}</Link>
              ) : (
                <span aria-current="page" className="truncate font-medium text-foreground">{label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
