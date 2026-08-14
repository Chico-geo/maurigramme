import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { listServicesAdmin } from "@/lib/services/service-catalog";
import {
  deleteServiceAction,
  updatePackagePriceAction,
} from "@/lib/admin/service-actions";

import { SearchBox } from "@/components/admin/search-box";
import { Pagination } from "@/components/admin/pagination";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { ServiceForm } from "@/components/admin/service-form";
import { CreateTrigger, EditTrigger } from "@/components/admin/triggers";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/services">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.services.title} — ${dict.admin.title}` };
}

export default async function AdminServicesPage(
  props: PageProps<"/[lang]/admin/services">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  const sp = await props.searchParams;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const page =
    typeof sp.page === "string" ? Math.max(1, Number(sp.page) || 1) : 1;

  const { items, totalPages } = await listServicesAdmin({ q, page });
  const basePath = `/${locale}/admin/services`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{dict.admin.services.title}</h1>
        <ServiceForm
          dict={dict}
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
            <TableHeaderCell>
              {dict.admin.services.serviceTitle}
            </TableHeaderCell>
            <TableHeaderCell>{dict.admin.services.slug}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.services.packages}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.actions.published}</TableHeaderCell>
            <TableHeaderCell />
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
            items.map((service) => (
              <TableRow key={service.id}>
                <TableCell className="font-medium">{service.title}</TableCell>
                <TableCell className="font-mono text-xs text-text-subtle">
                  {service.slug}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {service.packages.map((pkg) => (
                      <form
                        key={pkg.id}
                        action={updatePackagePriceAction.bind(null, pkg.id)}
                        className="flex items-center gap-1.5"
                      >
                        <Field label={pkg.tier} className="w-28">
                          <Input
                            name="startingPrice"
                            type="number"
                            defaultValue={pkg.startingPrice ?? ""}
                            className="h-8 text-xs"
                          />
                        </Field>
                        <Button type="submit" size="sm" variant="ghost">
                          {dict.admin.actions.save}
                        </Button>
                      </form>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={service.published ? "success" : "neutral"}>
                    {service.published
                      ? dict.admin.actions.published
                      : dict.admin.actions.unpublished}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <ServiceForm
                      dict={dict}
                      service={service}
                      trigger={<EditTrigger label={dict.admin.actions.edit} />}
                    />
                    <ConfirmDeleteButton
                      dict={dict}
                      label={`${dict.admin.actions.delete} ${service.title}`}
                      action={deleteServiceAction.bind(null, service.slug)}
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
