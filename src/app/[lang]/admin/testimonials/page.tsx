import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { listTestimonialsAdmin } from "@/lib/services/testimonial-catalog";
import { deleteTestimonialAction } from "@/lib/admin/testimonial-actions";

import { TestimonialForm } from "@/components/admin/testimonial-form";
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
  props: PageProps<"/[lang]/admin/testimonials">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.testimonials.title} — ${dict.admin.title}` };
}

export default async function AdminTestimonialsPage(
  props: PageProps<"/[lang]/admin/testimonials">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);
  const items = await listTestimonialsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{dict.admin.testimonials.title}</h1>
        <TestimonialForm
          dict={dict}
          trigger={<CreateTrigger label={dict.admin.actions.create} />}
        />
      </div>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>{dict.admin.testimonials.author}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.testimonials.role}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.testimonials.quote}</TableHeaderCell>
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
            items.map((t) => (
              <TableRow key={t.id}>
                <TableCell className="font-medium">{t.author}</TableCell>
                <TableCell className="text-text-muted">{t.role}</TableCell>
                <TableCell className="max-w-sm truncate text-text-muted">
                  {t.quote}
                </TableCell>
                <TableCell>
                  <Badge variant={t.published ? "success" : "neutral"}>
                    {t.published
                      ? dict.admin.actions.published
                      : dict.admin.actions.unpublished}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <TestimonialForm
                      dict={dict}
                      testimonial={t}
                      trigger={<EditTrigger label={dict.admin.actions.edit} />}
                    />
                    <ConfirmDeleteButton
                      dict={dict}
                      label={`${dict.admin.actions.delete} ${t.author}`}
                      action={deleteTestimonialAction.bind(null, t.id)}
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
