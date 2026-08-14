import Link from "next/link";
import { Search } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  durations,
  licenseTypes,
  softwareCategories,
  sortOptions,
} from "@/content/software";
import type { SoftwareQuery } from "@/lib/filter-software";
import { cn } from "@/lib/cn";
import { controlClasses } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

/**
 * A plain `<form method="get">`, not a client component: filtering is page
 * navigation, not local state, so it works without JavaScript and every
 * result is a shareable URL — same reasoning as the portfolio filter.
 */
export function SoftwareFilters({
  locale,
  dict,
  query,
}: {
  locale: Locale;
  dict: Dictionary;
  query: SoftwareQuery;
}) {
  const selectClasses = cn(controlClasses, "h-11");

  return (
    <form
      method="get"
      action={`/${locale}/software`}
      aria-label={dict.software.filterLabel}
      className="rounded-lg border border-border-subtle bg-surface-raised p-5"
    >
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-3.5 my-auto size-4.5 text-text-subtle"
        />
        <input
          type="search"
          name="q"
          defaultValue={query.q ?? ""}
          placeholder={dict.software.searchPlaceholder}
          aria-label={dict.software.searchLabel}
          className={cn(controlClasses, "h-12 ps-10.5")}
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select
          name="category"
          defaultValue={query.category ?? ""}
          aria-label={dict.software.categoryLabel}
          className={selectClasses}
        >
          <option value="">{dict.software.allCategories}</option>
          {softwareCategories.map((c) => (
            <option key={c} value={c}>
              {dict.software.categories[c]}
            </option>
          ))}
        </select>

        <select
          name="license"
          defaultValue={query.license ?? ""}
          aria-label={dict.software.licenseLabel}
          className={selectClasses}
        >
          <option value="">{dict.software.anyLicense}</option>
          {licenseTypes.map((l) => (
            <option key={l} value={l}>
              {dict.software.licenseTypes[l]}
            </option>
          ))}
        </select>

        <select
          name="duration"
          defaultValue={query.duration ?? ""}
          aria-label={dict.software.durationLabel}
          className={selectClasses}
        >
          <option value="">{dict.software.anyDuration}</option>
          {durations.map((d) => (
            <option key={d} value={d}>
              {dict.software.durations[d]}
            </option>
          ))}
        </select>

        <select
          name="sort"
          defaultValue={query.sort ?? "relevance"}
          aria-label={dict.software.sortLabel}
          className={selectClasses}
        >
          {sortOptions.map((s) => (
            <option key={s} value={s}>
              {dict.software.sort[s]}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1.5 text-sm text-text-muted">
          {dict.software.priceMin}
          <input
            type="number"
            name="priceMin"
            min={0}
            inputMode="numeric"
            defaultValue={query.priceMin ?? ""}
            className={cn(controlClasses, "h-11 w-32")}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-text-muted">
          {dict.software.priceMax}
          <input
            type="number"
            name="priceMax"
            min={0}
            inputMode="numeric"
            defaultValue={query.priceMax ?? ""}
            className={cn(controlClasses, "h-11 w-32")}
          />
        </label>

        <div className="ms-auto flex gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href={`/${locale}/software`}>
              {dict.software.clearFilters}
            </Link>
          </Button>
          <Button type="submit" size="sm">
            {dict.software.filterLabel}
          </Button>
        </div>
      </div>
    </form>
  );
}
