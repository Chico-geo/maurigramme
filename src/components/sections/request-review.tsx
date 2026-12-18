import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { services } from "@/content/services";
import type { BudgetRange, DeadlineOption } from "@/content/request";
import type { WebsiteType } from "@/content/web-development";

/** Read-only recap of steps 1–2, shown on the final step before submit. */
export function RequestReview({
  dict,
  locale,
  data,
}: {
  dict: Dictionary;
  locale: Locale;
  data: Record<string, string>;
}) {
  const service = services[locale].find((s) => s.slug === data.service);

  const rows: Array<[string, string]> = [
    [dict.request.fields.fullName, data.fullName],
    [dict.request.fields.email, data.email],
    [dict.request.fields.phone, data.phone],
    [dict.request.fields.service, service?.title ?? data.service],
    [
      dict.request.fields.projectType,
      data.projectType === "service"
        ? (service?.title ?? dict.request.service)
        : data.projectType === "other"
          ? dict.request.other
          : dict.webDevelopment.types[data.projectType as WebsiteType],
    ],
    [
      dict.request.fields.budget,
      dict.request.budgetRanges[data.budget as BudgetRange],
    ],
    [
      dict.request.fields.deadline,
      dict.request.deadlineOptions[data.deadline as DeadlineOption],
    ],
  ];

  return (
    <div className="rounded-lg border border-border-subtle bg-surface-base p-5">
      <h3 className="text-sm font-medium text-text-primary">
        {dict.request.reviewTitle}
      </h3>
      <dl className="mt-4 space-y-2.5 text-sm">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="text-text-muted">{label}</dt>
              <dd className="min-w-0 text-end text-text-primary">{value}</dd>
            </div>
          ))}
      </dl>
      <p className="mt-4 border-t border-border-subtle pt-4 text-sm text-text-muted">
        {data.description}
      </p>
    </div>
  );
}
