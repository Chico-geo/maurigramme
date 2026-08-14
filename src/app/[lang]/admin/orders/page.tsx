import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { listOrdersAdmin } from "@/lib/services/order-catalog";
import { orderStatuses } from "@/lib/schemas/order";
import { formatPrice } from "@/lib/format-price";

import { SearchBox } from "@/components/admin/search-box";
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
  props: PageProps<"/[lang]/admin/orders">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.orders.title} — ${dict.admin.title}` };
}

const statusBadge = {
  PENDING: "neutral",
  CONFIRMED: "technical",
  IN_PROGRESS: "warning",
  REVIEW: "warning",
  COMPLETED: "success",
  CANCELLED: "danger",
} as const;

export default async function AdminOrdersPage(
  props: PageProps<"/[lang]/admin/orders">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  const sp = await props.searchParams;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const status = typeof sp.status === "string" ? sp.status : undefined;
  const page =
    typeof sp.page === "string" ? Math.max(1, Number(sp.page) || 1) : 1;

  const { items, totalPages } = await listOrdersAdmin({ q, status, page });
  const basePath = `/${locale}/admin/orders`;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{dict.admin.orders.title}</h1>

      <div className="flex flex-wrap items-end gap-4">
        <SearchBox
          action={basePath}
          defaultValue={q}
          placeholder={dict.admin.actions.search}
          extraFields={{ status }}
        />
        <form method="get" action={basePath} className="flex items-end gap-3">
          {q && <input type="hidden" name="q" value={q} />}
          <Field label={dict.admin.orders.status} className="w-48">
            <NativeSelect name="status" defaultValue={status ?? ""}>
              <option value="">{dict.admin.actions.allStatuses}</option>
              {orderStatuses.map((s) => (
                <option key={s} value={s}>
                  {dict.admin.orders.statuses[s]}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Button type="submit" variant="outline" size="sm">
            {dict.admin.actions.search}
          </Button>
        </form>
      </div>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>{dict.admin.orders.orderNumber}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.orders.customer}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.orders.status}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.orders.total}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.orders.date}</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="py-10 text-center text-text-subtle"
              >
                {dict.admin.actions.noResults}
              </TableCell>
            </TableRow>
          ) : (
            items.map((order) => {
              const total = order.items.reduce(
                (sum, item) => sum + item.subtotal,
                0,
              );
              return (
                <TableRow key={order.id}>
                  <TableCell>
                    <Link
                      href={`${basePath}/${order.id}`}
                      className="font-mono text-xs text-accent-premium hover:underline"
                    >
                      {order.orderNumber}
                    </Link>
                  </TableCell>
                  <TableCell>{order.user.name}</TableCell>
                  <TableCell>
                    <Badge variant={statusBadge[order.status]}>
                      {dict.admin.orders.statuses[order.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">
                    {formatPrice(total, locale)}
                  </TableCell>
                  <TableCell className="text-text-muted">
                    {new Intl.DateTimeFormat(locale).format(order.createdAt)}
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>

      <Pagination
        page={page}
        totalPages={totalPages}
        buildHref={(p) =>
          `${basePath}?${new URLSearchParams({ ...(q ? { q } : {}), ...(status ? { status } : {}), page: String(p) })}`
        }
        previousLabel={dict.admin.actions.previous}
        nextLabel={dict.admin.actions.next}
        pageOfLabel={dict.admin.actions.pageOf}
      />
    </div>
  );
}
