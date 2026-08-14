import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { listMessagesAdmin } from "@/lib/services/message-catalog";
import { cn } from "@/lib/cn";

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

export async function generateMetadata(
  props: PageProps<"/[lang]/admin/messages">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.messages.title} — ${dict.admin.title}` };
}

const statusBadge = {
  UNREAD: "technical",
  READ: "neutral",
  REPLIED: "success",
  ARCHIVED: "neutral",
} as const;

export default async function AdminMessagesPage(
  props: PageProps<"/[lang]/admin/messages">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  const sp = await props.searchParams;
  const page =
    typeof sp.page === "string" ? Math.max(1, Number(sp.page) || 1) : 1;
  const { items, totalPages } = await listMessagesAdmin({ page });
  const basePath = `/${locale}/admin/messages`;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{dict.admin.messages.title}</h1>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>{dict.admin.messages.from}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.messages.subject}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.orders.status}</TableHeaderCell>
            <TableHeaderCell>{dict.admin.messages.date}</TableHeaderCell>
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
            items.map((message) => (
              <TableRow
                key={message.id}
                className={cn(message.status === "UNREAD" && "font-semibold")}
              >
                <TableCell>
                  <Link
                    href={`${basePath}/${message.id}`}
                    className="text-accent-premium hover:underline"
                  >
                    {message.name}
                  </Link>
                </TableCell>
                <TableCell className="max-w-xs truncate text-text-muted">
                  {message.subject ?? message.body}
                </TableCell>
                <TableCell>
                  <Badge variant={statusBadge[message.status]}>
                    {dict.admin.messages.statuses[message.status]}
                  </Badge>
                </TableCell>
                <TableCell className="text-text-muted">
                  {new Intl.DateTimeFormat(locale).format(message.createdAt)}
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
          `${basePath}?${new URLSearchParams({ page: String(p) })}`
        }
        previousLabel={dict.admin.actions.previous}
        nextLabel={dict.admin.actions.next}
        pageOfLabel={dict.admin.actions.pageOf}
      />
    </div>
  );
}
