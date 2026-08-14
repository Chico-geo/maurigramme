import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { listCustomersAdmin } from "@/lib/services/customer-catalog";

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

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/customers">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.customers.title} — ${dict.admin.title}` };
}

export default async function AdminCustomersPage(
  props: PageProps<"/[lang]/admin/customers">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  const sp = await props.searchParams;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const page =
    typeof sp.page === "string" ? Math.max(1, Number(sp.page) || 1) : 1;

  const { items, totalPages } = await listCustomersAdmin({ q, page });
  const basePath = `/${locale}/admin/customers`;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{dict.admin.customers.title}</h1>

      <SearchBox
        action={basePath}
        defaultValue={q}
        placeholder={dict.admin.actions.search}
      />

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>{dict.admin.customers.name}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.customers.email}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.customers.phone}</TableHeaderCell>
            <TableHeaderCell>
              {dict.admin.customers.ordersCount}
            </TableHeaderCell>
            <TableHeaderCell>{dict.admin.customers.joined}</TableHeaderCell>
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
            items.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell className="text-text-muted">
                  {customer.email}
                </TableCell>
                <TableCell className="text-text-muted">
                  {customer.phone ?? "—"}
                </TableCell>
                <TableCell>{customer._count.orders}</TableCell>
                <TableCell className="text-text-muted">
                  {new Intl.DateTimeFormat(locale).format(customer.createdAt)}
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
          `${basePath}?${new URLSearchParams({ ...(q ? { q } : {}), page: String(p) })}`
        }
        previousLabel={dict.admin.actions.previous}
        nextLabel={dict.admin.actions.next}
        pageOfLabel={dict.admin.actions.pageOf}
      />
    </div>
  );
}
