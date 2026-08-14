import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { listFaqAdmin } from "@/lib/services/faq-catalog";
import { deleteFaqAction } from "@/lib/admin/faq-actions";

import { FaqForm } from "@/components/admin/faq-form";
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
  props: PageProps<"/[lang]/admin/faq">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.faq.title} — ${dict.admin.title}` };
}

export default async function AdminFaqPage(
  props: PageProps<"/[lang]/admin/faq">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);
  const items = await listFaqAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{dict.admin.faq.title}</h1>
        <FaqForm
          dict={dict}
          trigger={<CreateTrigger label={dict.admin.actions.create} />}
        />
      </div>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>{dict.admin.faq.question}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.faq.order}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.actions.published}</TableHeaderCell>
            <TableHeaderCell />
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
            items.map((faq) => (
              <TableRow key={faq.id}>
                <TableCell className="max-w-md font-medium">
                  {faq.question}
                </TableCell>
                <TableCell>{faq.order}</TableCell>
                <TableCell>
                  <Badge variant={faq.published ? "success" : "neutral"}>
                    {faq.published
                      ? dict.admin.actions.published
                      : dict.admin.actions.unpublished}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <FaqForm
                      dict={dict}
                      faq={faq}
                      trigger={<EditTrigger label={dict.admin.actions.edit} />}
                    />
                    <ConfirmDeleteButton
                      dict={dict}
                      label={`${dict.admin.actions.delete} ${faq.question}`}
                      action={deleteFaqAction.bind(null, faq.id)}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
