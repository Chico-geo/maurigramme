import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";

/**
 * Real links with a `page` query param — not client state — so a page is
 * shareable and works without JavaScript, same reasoning as the portfolio
 * and software filters.
 */
export function Pagination({
  page,
  totalPages,
  buildHref,
  previousLabel,
  nextLabel,
  pageOfLabel,
}: {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
  previousLabel: string;
  nextLabel: string;
  pageOfLabel: string;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav className="mt-4 flex items-center justify-between gap-4">
      <Button
        asChild
        variant="outline"
        size="sm"
        className={cn(page <= 1 && "pointer-events-none opacity-45")}
      >
        <Link href={buildHref(Math.max(1, page - 1))} aria-disabled={page <= 1}>
          <ChevronLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
          {previousLabel}
        </Link>
      </Button>

      <p className="text-sm text-text-muted">
        {pageOfLabel
          .replace("{current}", String(page))
          .replace("{total}", String(totalPages))}
      </p>

      <Button
        asChild
        variant="outline"
        size="sm"
        className={cn(page >= totalPages && "pointer-events-none opacity-45")}
      >
        <Link
          href={buildHref(Math.min(totalPages, page + 1))}
          aria-disabled={page >= totalPages}
        >
          {nextLabel}
          <ChevronRight aria-hidden="true" className="size-4 rtl:rotate-180" />
        </Link>
      </Button>
    </nav>
  );
}
