import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { listRequestsAdmin } from "@/lib/services/request-catalog";
import { requestStatuses } from "@/lib/schemas/project-request";

import { Pagination } from "@/components/admin/pagination";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { NativeSelect } from "@/components/ui/native-select";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/requests">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.requests.title} — ${dict.admin.title}` };
}

const statusBadge = {
  NEW: "technical",
  CONTACTED: "warning",
  IN_PROGRESS: "warning",
  CLOSED: "neutral",
} as const;

export default async function AdminRequestsPage(
  props: PageProps<"/[lang]/admin/requests">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  const sp = await props.searchParams;
  const status = typeof sp.status === "string" ? sp.status : undefined;
  const page =
    typeof sp.page === "string" ? Math.max(1, Number(sp.page) || 1) : 1;

  const { items, totalPages } = await listRequestsAdmin({ status, page });
  const basePath = `/${locale}/admin/requests`;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{dict.admin.requests.title}</h1>

      <form method="get" action={basePath} className="flex items-end gap-3">
        <Field label={dict.admin.requests.status} className="w-48">
          <NativeSelect name="status" defaultValue={status ?? ""}>
            <option value="">{dict.admin.actions.allStatuses}</option>
            {requestStatuses.map((s) => (
              <option key={s} value={s}>
                {dict.admin.requests.statuses[s]}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Button type="submit" variant="outline" size="sm">
          {dict.admin.actions.search}
        </Button>
      </form>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>{dict.admin.requests.name}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.requests.service}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.requests.status}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.requests.date}</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="py-10 text-center text-text-subtle"
              >
                {dict.admin.actions.noResults}
              </TableCell>
            </TableRow>
          ) : (
            items.map((request) => (
              <TableRow key={request.id}>
                <TableCell>
                  <Link
                    href={`${basePath}/${request.id}`}
                    className="font-medium text-accent-premium hover:underline"
                  >
                    {request.fullName}
                  </Link>
                </TableCell>
                <TableCell className="text-text-muted">
                  {request.service?.title ?? "—"}
                </TableCell>
                <TableCell>
                  <Badge variant={statusBadge[request.status]}>
                    {dict.admin.requests.statuses[request.status]}
                  </Badge>
                </TableCell>
                <TableCell className="text-text-muted">
                  {new Intl.DateTimeFormat(locale).format(request.createdAt)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Pagination
        page={page}
        totalPages={totalPages}
        buildHref={(p) =>
          `${basePath}?${new URLSearchParams({ ...(status ? { status } : {}), page: String(p) })}`
        }
        previousLabel={dict.admin.actions.previous}
        nextLabel={dict.admin.actions.next}
        pageOfLabel={dict.admin.actions.pageOf}
      />
    </div>
  );
}
