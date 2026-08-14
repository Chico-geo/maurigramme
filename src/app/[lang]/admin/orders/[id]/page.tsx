import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isLocale, localeDirection } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { getOrderById } from "@/lib/services/order-catalog";
import {
  updateOrderStatusAction,
  updateOrderNotesAction,
} from "@/lib/admin/order-actions";
import {
  confirmPaymentAction,
  failPaymentAction,
} from "@/lib/admin/payment-actions";
import { orderStatuses } from "@/lib/schemas/order";
import { formatPrice } from "@/lib/format-price";
import { NotFoundError } from "@/lib/errors";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/table";

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/orders/[id]">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.orders.title} — ${dict.admin.title}` };
}

const itemLabel = (
  item: Awaited<ReturnType<typeof getOrderById>>["items"][number],
) =>
  item.softwareProduct?.name ??
  item.service?.title ??
  item.servicePackage?.tier ??
  "—";

const paymentStatusBadge = {
  PENDING: "neutral",
  PROCESSING: "warning",
  PAID: "success",
  FAILED: "danger",
  REFUNDED: "neutral",
} as const;

const settleablePaymentStatuses = ["PENDING", "PROCESSING"] as const;

export default async function AdminOrderDetailPage(
  props: PageProps<"/[lang]/admin/orders/[id]">,
) {
  const { lang: locale, id } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  let order;
  try {
    order = await getOrderById(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  const Back = localeDirection[locale] === "rtl" ? ArrowRight : ArrowLeft;
  const total = order.items.reduce((sum, item) => sum + item.subtotal, 0);

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href={`/${locale}/admin/orders`}
        className="inline-flex items-center gap-2 text-sm text-text-subtle hover:text-text-primary"
      >
        <Back aria-hidden="true" className="size-4" />
        {dict.admin.orders.title}
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-mono text-2xl font-bold">{order.orderNumber}</h1>
        <Badge variant="technical">
          {dict.admin.orders.statuses[order.status]}
        </Badge>
      </div>

      <Card variant="outlined" padding="md">
        <h2 className="text-sm font-medium text-text-subtle">
          {dict.admin.orders.customer}
        </h2>
        <p className="mt-2 font-medium">{order.user.name}</p>
        <p className="text-sm text-text-muted">{order.user.email}</p>
        {order.user.phone && (
          <p className="text-sm text-text-muted">{order.user.phone}</p>
        )}
      </Card>

      <Card variant="outlined" padding="md">
        <h2 className="text-sm font-medium text-text-subtle">
          {dict.admin.orders.items}
        </h2>
        <Table className="mt-3">
          <TableHead>
            <TableRow>
              <TableHeaderCell>{dict.admin.orders.items}</TableHeaderCell>
              <TableHeaderCell>{dict.admin.orders.total}</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {order.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{itemLabel(item)}</TableCell>
                <TableCell className="font-mono text-xs">
                  {formatPrice(item.subtotal, locale)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-3 text-end font-mono text-lg text-accent-premium">
          {formatPrice(total, locale)}
        </p>
      </Card>

      <Card variant="outlined" padding="md">
        <h2 className="text-sm font-medium text-text-subtle">
          {dict.admin.orders.payments}
        </h2>
        {order.payments.length === 0 ? (
          <p className="mt-2 text-sm text-text-subtle">
            {dict.admin.actions.noResults}
          </p>
        ) : (
          <ul className="mt-2 space-y-3">
            {order.payments.map((p) => (
              <li
                key={p.id}
                className="flex flex-wrap items-center justify-between gap-2 text-sm"
              >
                <span className="text-text-muted">{p.provider}</span>
                <Badge variant={paymentStatusBadge[p.status]}>
                  {dict.admin.orders.paymentStatuses[p.status]}
                </Badge>
                <span className="font-mono text-xs">
                  {formatPrice(p.amount, locale)}
                </span>
                {settleablePaymentStatuses.includes(
                  p.status as (typeof settleablePaymentStatuses)[number],
                ) && (
                  <div className="flex gap-2">
                    <form action={confirmPaymentAction.bind(null, p.id)}>
                      <Button type="submit" size="sm" variant="outline">
                        {dict.admin.orders.confirmPayment}
                      </Button>
                    </form>
                    <form action={failPaymentAction.bind(null, p.id)}>
                      <Button type="submit" size="sm" variant="ghost">
                        {dict.admin.orders.failPayment}
                      </Button>
                    </form>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card variant="outlined" padding="md">
        <h2 className="text-sm font-medium text-text-subtle">
          {dict.admin.orders.updateStatus}
        </h2>
        <form
          action={updateOrderStatusAction.bind(null, order.id)}
          className="mt-3 flex items-end gap-3"
        >
          <Field label={dict.admin.orders.status} className="w-56">
            <NativeSelect name="status" defaultValue={order.status}>
              {orderStatuses.map((s) => (
                <option key={s} value={s}>
                  {dict.admin.orders.statuses[s]}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <Button type="submit">{dict.admin.actions.save}</Button>
        </form>
      </Card>

      <Card variant="outlined" padding="md">
        <form
          action={updateOrderNotesAction.bind(null, order.id)}
          className="space-y-3"
        >
          <Field label={dict.admin.orders.notes}>
            <Textarea name="notes" defaultValue={order.notes ?? ""} rows={4} />
          </Field>
          <Button type="submit" size="sm">
            {dict.admin.actions.save}
          </Button>
        </form>
      </Card>

      <Card variant="outlined" padding="md">
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <dt className="text-text-subtle">{dict.admin.orders.date}</dt>
          <dd>
            {new Intl.DateTimeFormat(locale, {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(order.createdAt)}
          </dd>
        </dl>
      </Card>
    </div>
  );
}
