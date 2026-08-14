import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { isLocale, localeDirection } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { getRequestById } from "@/lib/services/request-catalog";
import {
  acceptRequestAction,
  rejectRequestAction,
  updateRequestStatusAction,
  updateRequestNotesAction,
} from "@/lib/admin/request-actions";
import { requestStatuses } from "@/lib/schemas/project-request";
import { NotFoundError } from "@/lib/errors";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/requests/[id]">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.requests.title} — ${dict.admin.title}` };
}

export default async function AdminRequestDetailPage(
  props: PageProps<"/[lang]/admin/requests/[id]">,
) {
  const { lang: locale, id } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  let request;
  try {
    request = await getRequestById(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  const Back = localeDirection[locale] === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div className="max-w-2xl space-y-6">
      <Link
        href={`/${locale}/admin/requests`}
        className="inline-flex items-center gap-2 text-sm text-text-subtle hover:text-text-primary"
      >
        <Back aria-hidden="true" className="size-4" />
        {dict.admin.requests.title}
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{request.fullName}</h1>
        <Badge variant="technical">
          {dict.admin.requests.statuses[request.status]}
        </Badge>
      </div>

      <Card variant="outlined" padding="md">
        <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-text-subtle">{dict.request.fields.email}</dt>
            <dd>{request.email}</dd>
          </div>
          <div>
            <dt className="text-text-subtle">{dict.request.fields.phone}</dt>
            <dd>{request.phone}</dd>
          </div>
          <div>
            <dt className="text-text-subtle">{dict.admin.requests.service}</dt>
            <dd>{request.service?.title ?? "—"}</dd>
          </div>
          <div>
            <dt className="text-text-subtle">{dict.request.fields.budget}</dt>
            <dd>
              {dict.request.budgetRanges[
                request.budget as keyof typeof dict.request.budgetRanges
              ] ?? request.budget}
            </dd>
          </div>
        </dl>
        <div className="mt-4 border-t border-border-subtle pt-4">
          <dt className="text-sm text-text-subtle">
            {dict.request.fields.description}
          </dt>
          <dd className="mt-1 text-sm text-text-primary">
            {request.description}
          </dd>
        </div>
        {request.file && (
          <p className="mt-4 text-sm text-text-muted">
            📎 {request.file.originalName}
          </p>
        )}
      </Card>

      <Card variant="outlined" padding="md">
        <h2 className="text-sm font-medium text-text-subtle">
          {dict.admin.requests.status}
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <form action={acceptRequestAction.bind(null, request.id)}>
            <Button type="submit" variant="technical" size="sm">
              <CheckCircle2 aria-hidden="true" className="size-4" />
              {dict.admin.requests.accept}
            </Button>
          </form>
          <form action={rejectRequestAction.bind(null, request.id)}>
            <Button
              type="submit"
              variant="outline"
              size="sm"
              className="border-status-danger text-status-danger hover:bg-status-danger/10"
            >
              <XCircle aria-hidden="true" className="size-4" />
              {dict.admin.requests.reject}
            </Button>
          </form>
        </div>

        <form
          action={updateRequestStatusAction.bind(null, request.id)}
          className="mt-4 flex items-end gap-3"
        >
          <Field label={dict.admin.orders.updateStatus} className="w-56">
            <NativeSelect name="status" defaultValue={request.status}>
              {requestStatuses.map((s) => (
                <option key={s} value={s}>
                  {dict.admin.requests.statuses[s]}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Button type="submit" variant="outline" size="sm">
            {dict.admin.actions.save}
          </Button>
        </form>
      </Card>

      <Card variant="outlined" padding="md">
        <form
          action={updateRequestNotesAction.bind(null, request.id)}
          className="space-y-3"
        >
          <Field label={dict.admin.requests.addNote}>
            <Textarea
              name="notes"
              defaultValue={request.notes ?? ""}
              rows={4}
            />
          </Field>
          <Button type="submit" size="sm">
            {dict.admin.actions.save}
          </Button>
        </form>
      </Card>
    </div>
  );
}
