import {
  durations,
  licenseTypes,
  softwareCategories,
  sortOptions,
  type Duration,
  type LicenseType,
  type SoftwareCategory,
  type SoftwareProduct,
  type SortOption,
} from "@/content/software";

export type SoftwareQuery = {
  q?: string;
  category?: SoftwareCategory;
  license?: LicenseType;
  duration?: Duration;
  priceMin?: number;
  priceMax?: number;
  sort?: SortOption;
};

/** Narrows a raw `searchParams` value to a known enum member, or `undefined`. */
function pick<T extends string>(value: string | undefined, allowed: readonly T[]): T | undefined {
  return allowed.includes(value as T) ? (value as T) : undefined;
}

function toNumber(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : undefined;
}

/** Reads the page's raw `searchParams` into a typed, validated query. */
export function parseSoftwareQuery(raw: Record<string, string | string[] | undefined>): SoftwareQuery {
  const str = (key: string) => {
    const v = raw[key];
    return typeof v === "string" ? v : undefined;
  };

  return {
    q: str("q")?.trim() || undefined,
    category: pick(str("category"), softwareCategories),
    license: pick(str("license"), licenseTypes),
    duration: pick(str("duration"), durations),
    priceMin: toNumber(str("priceMin")),
    priceMax: toNumber(str("priceMax")),
    sort: pick(str("sort"), sortOptions),
  };
}

export function filterAndSortProducts(
  products: readonly SoftwareProduct[],
  query: SoftwareQuery,
): readonly SoftwareProduct[] {
  const q = query.q?.toLocaleLowerCase();

  const filtered = products.filter((product) => {
    if (q && !product.name.toLocaleLowerCase().includes(q)) return false;
    if (query.category && product.category !== query.category) return false;
    if (query.license && product.licenseType !== query.license) return false;
    if (query.duration && product.duration !== query.duration) return false;
    if (query.priceMin !== undefined && product.price < query.priceMin) return false;
    if (query.priceMax !== undefined && product.price > query.priceMax) return false;
    return true;
  });

  const sorted = [...filtered];
  switch (query.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      // "relevance" — catalogue order, curated rather than computed.
      break;
  }

  return sorted;
}
