"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/**
 * The desktop nav list.
 *
 * A client leaf purely so the current page can be marked. Eight items with no
 * indication of where you are is a real orientation cost, and `aria-current`
 * is the accessible half of the same fix — the underline is what sighted
 * visitors read, `aria-current` is what a screen reader announces.
 *
 * The rest of the navbar stays on the server; only this list ships.
 */
export function NavLinks({
  items,
}: {
  items: readonly { href: string; label: string }[];
}) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-0.5">
      {items.map(({ href, label }) => {
        // Anchors (`/ar#about`) are positions on the homepage, not routes, so
        // they never own the active state — otherwise every one of them would
        // light up alongside Home on `/ar`. Compared on the path alone, they
        // would all match it exactly.
        const isAnchor = href.includes("#");

        // A section link is active for its whole subtree (`/ar/services/x`
        // keeps "Services" lit), but the home link only for its exact path —
        // otherwise `/ar` prefixes every route and lights up everywhere.
        const isHome = href.split("/").filter(Boolean).length === 1;
        const active =
          !isAnchor &&
          (isHome
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`));

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative rounded-md px-3 py-2 text-sm",
                // Arabic labels are long ("تطوير المواقع", "الأسئلة الشائعة"),
                // and allowed to wrap they broke onto a second line each,
                // doubling the height of the bar and scattering the row.
                "whitespace-nowrap",
                "transition-colors duration-(--duration-fast) ease-(--ease-out-soft)",
                active
                  ? "text-text-primary"
                  : "text-text-muted hover:text-text-primary",
              )}
            >
              {label}
              {active && (
                <span
                  aria-hidden="true"
                  // Inset rather than full width so the rule reads as a mark
                  // under the word, not as a box edge.
                  className="absolute inset-x-3 -bottom-px h-px bg-accent-premium"
                />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
