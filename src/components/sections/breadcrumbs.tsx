import Link from "next/link";

export type BreadcrumbItem = { label: string; href?: string };

/**
 * `<ol>` of real links, not decorative text — a screen reader announces
 * "breadcrumb, list of 3 items", and the current page is marked
 * `aria-current="page"` rather than just styled differently. The `/`
 * separator needs no RTL mirroring (unlike a chevron/arrow): normal
 * bidi text flow inside a logical `flex` row already reads correctly in
 * both directions once `dir` is set on `<html>`.
 */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-text-subtle">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="text-text-primary"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center transition-colors duration-(--duration-fast) hover:text-text-primary"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
