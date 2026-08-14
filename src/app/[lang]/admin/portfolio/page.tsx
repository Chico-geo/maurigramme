import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import {
  listPortfolioAdmin,
  listPortfolioCategories,
} from "@/lib/services/portfolio-catalog";
import { deletePortfolioAction } from "@/lib/admin/portfolio-actions";

import { SearchBox } from "@/components/admin/search-box";
import { Pagination } from "@/components/admin/pagination";
import { PortfolioForm } from "@/components/admin/portfolio-form";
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
  props: PageProps<"/[lang]/admin/portfolio">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.portfolio.title} — ${dict.admin.title}` };
}

export default async function AdminPortfolioPage(
  props: PageProps<"/[lang]/admin/portfolio">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  const sp = await props.searchParams;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const page =
    typeof sp.page === "string" ? Math.max(1, Number(sp.page) || 1) : 1;

  const [{ items, totalPages }, categories] = await Promise.all([
    listPortfolioAdmin({ q, page }),
    listPortfolioCategories(),
  ]);
  const basePath = `/${locale}/admin/portfolio`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{dict.admin.portfolio.title}</h1>
        <PortfolioForm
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
            <TableHeaderCell>
              {dict.admin.portfolio.projectTitle}
            </TableHeaderCell>
            <TableHeaderCell>{dict.admin.portfolio.category}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.portfolio.span}</TableHeaderCell>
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
            items.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.title}</TableCell>
                <TableCell className="text-text-muted">
                  {project.category.name}
                </TableCell>
                <TableCell className="text-text-muted">
                  {project.span}
                </TableCell>
                <TableCell>
                  <Badge variant={project.published ? "success" : "neutral"}>
                    {project.published
                      ? dict.admin.actions.published
                      : dict.admin.actions.unpublished}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <PortfolioForm
                      dict={dict}
                      categories={categories}
                      project={project}
                      trigger={<EditTrigger label={dict.admin.actions.edit} />}
                    />
                    <ConfirmDeleteButton
                      dict={dict}
                      label={`${dict.admin.actions.delete} ${project.title}`}
                      action={deletePortfolioAction.bind(null, project.id)}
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
