import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isLocale, localeDirection } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { getMessageById } from "@/lib/services/message-catalog";
import { updateMessageStatusAction } from "@/lib/admin/message-actions";
import { messageStatuses } from "@/lib/schemas/message";
import { NotFoundError } from "@/lib/errors";

import { Card } from "@/components/ui/card";
import { NativeSelect } from "@/components/ui/native-select";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/messages/[id]">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.messages.title} — ${dict.admin.title}` };
}

export default async function AdminMessageDetailPage(
  props: PageProps<"/[lang]/admin/messages/[id]">,
) {
  const { lang: locale, id } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  let message;
  try {
    message = await getMessageById(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  const Back = localeDirection[locale] === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div className="max-w-2xl space-y-6">
      <Link
        href={`/${locale}/admin/messages`}
        className="inline-flex items-center gap-2 text-sm text-text-subtle hover:text-text-primary"
      >
        <Back aria-hidden="true" className="size-4" />
        {dict.admin.messages.title}
      </Link>

      <h1 className="text-2xl font-bold">{message.subject ?? message.name}</h1>

      <Card variant="outlined" padding="md">
        <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-text-subtle">{dict.admin.messages.from}</dt>
            <dd>
              {message.name} · {message.email}
            </dd>
          </div>
          {message.phone && (
            <div>
              <dt className="text-text-subtle">{dict.request.fields.phone}</dt>
              <dd>{message.phone}</dd>
            </div>
          )}
        </dl>
        <div className="mt-4 border-t border-border-subtle pt-4">
          <p className="text-sm text-text-primary">{message.body}</p>
        </div>
      </Card>

      <Card variant="outlined" padding="md">
        <h2 className="text-sm font-medium text-text-subtle">
          {dict.admin.orders.status}
        </h2>
        <form
          action={updateMessageStatusAction.bind(null, message.id)}
          className="mt-3 flex items-end gap-3"
        >
          <Field label={dict.admin.orders.status} className="w-56">
            <NativeSelect name="status" defaultValue={message.status}>
              {messageStatuses.map((s) => (
                <option key={s} value={s}>
                  {dict.admin.messages.statuses[s]}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Button type="submit" variant="outline" size="sm">
            {dict.admin.actions.save}
          </Button>
        </form>
      </Card>
    </div>
  );
}
