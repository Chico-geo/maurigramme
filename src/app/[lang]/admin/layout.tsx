import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { requireAdmin } from "@/lib/authz";
import { UnauthorizedError, ForbiddenError } from "@/lib/errors";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Wordmark } from "@/components/layout/wordmark";
import { Button } from "@/components/ui/button";
import { signOutAction } from "@/lib/sign-out-action";

/**
 * The server-side gate for every `/admin/*` route (CLAUDE.md §10:
 * deny-by-default, never just hidden in the UI). `src/proxy.ts` already
 * keeps non-admins out before a request reaches here — this is the second,
 * intentionally redundant layer (same reasoning as ADR-006's locale check):
 * a route that only checks once is one refactor away from checking zero
 * times. Every page under `src/app/[lang]/admin/` inherits this for free
 * and does not need its own `requireAdmin()` call.
 */
export default async function AdminLayout({
  children,
  params,
}: LayoutProps<"/[lang]/admin">) {
  const { lang: locale } = await params;
  if (!isLocale(locale)) notFound();

  let user;
  try {
    user = await requireAdmin();
  } catch (err) {
    if (err instanceof UnauthorizedError || err instanceof ForbiddenError) {
      redirect(`/${locale}/sign-in`);
    }
    throw err;
  }

  const dict = await getDictionaryFor(locale);

  return (
    <div className="grid min-h-svh grid-cols-1 lg:grid-cols-[16rem_1fr]">
      <aside className="hidden border-e border-border-subtle bg-surface-raised lg:block">
        <div className="border-b border-border-subtle p-4">
          <Wordmark className="text-lg" />
        </div>
        <AdminSidebar locale={locale} dict={dict} />
      </aside>

      <div className="flex flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-border-subtle px-6 py-4">
          <p className="text-sm text-text-muted">
            {dict.admin.welcome.replace("{name}", user.name ?? user.email ?? "")}
          </p>
          <form action={signOutAction}>
            <Button type="submit" variant="ghost" size="sm">
              {dict.auth.signOut}
            </Button>
          </form>
        </header>

        <main id="main" className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
