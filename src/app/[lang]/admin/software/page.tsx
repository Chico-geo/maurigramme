import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import {
  listSoftwareAdmin,
  listSoftwareCategories,
} from "@/lib/services/software-catalog";
import { deleteSoftwareAction } from "@/lib/admin/software-actions";
import { formatPrice } from "@/lib/format-price";

import { SearchBox } from "@/components/admin/search-box";
import { Pagination } from "@/components/admin/pagination";
import { SoftwareForm } from "@/components/admin/software-form";
import { CreateTrigger, EditTrigger } from "@/components/admin/triggers";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/software">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.software.title} — ${dict.admin.title}` };
}

export default async function AdminSoftwarePage(
  props: PageProps<"/[lang]/admin/software">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  const sp = await props.searchParams;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const page =
    typeof sp.page === "string" ? Math.max(1, Number(sp.page) || 1) : 1;

  const [{ items, totalPages }, categories] = await Promise.all([
    listSoftwareAdmin({ q, page }),
    listSoftwareCategories(),
  ]);
  const basePath = `/${locale}/admin/software`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{dict.admin.software.title}</h1>
        <SoftwareForm
          dict={dict}
          categories={categories}
          trigger={<CreateTrigger label={dict.admin.actions.create} />}
        />
      </div>

      <SearchBox
        action={basePath}
        defaultValue={q}
        placeholder={dict.admin.actions.search}
      />

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>{dict.admin.software.name}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.software.category}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.software.price}</TableHeaderCell>
            <TableHeaderCell>
              {dict.admin.software.availability}
            </TableHeaderCell>
            <TableHeaderCell>{dict.admin.actions.published}</TableHeaderCell>
            <TableHeaderCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="py-10 text-center text-text-subtle"
              >
                {dict.admin.actions.noResults}
              </TableCell>
            </TableRow>
          ) : (
            items.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell className="text-text-muted">
                  {product.category.name}
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {formatPrice(product.price, locale)}
                </TableCell>
                <TableCell className="text-text-muted">
                  {product.availability}
                </TableCell>
                <TableCell>
                  <Badge variant={product.published ? "success" : "neutral"}>
                    {product.published
                      ? dict.admin.actions.published
                      : dict.admin.actions.unpublished}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <SoftwareForm
                      dict={dict}
                      categories={categories}
                      product={product}
                      trigger={<EditTrigger label={dict.admin.actions.edit} />}
                    />
                    <ConfirmDeleteButton
                      dict={dict}
                      label={`${dict.admin.actions.delete} ${product.name}`}
                      action={deleteSoftwareAction.bind(null, product.id)}
                    />
                  </div>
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
