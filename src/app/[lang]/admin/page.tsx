import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { getDashboardStats } from "@/lib/services/dashboard";
import { formatPrice } from "@/lib/format-price";
import { StatCard } from "@/components/admin/stat-card";
import { RevenueChart } from "@/components/admin/revenue-chart";
import { OrdersByStatusChart } from "@/components/admin/orders-by-status-chart";

export async function generateMetadata(
  props: PageProps<"/[lang]/admin">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return { title: `${dict.admin.nav.dashboard} — ${dict.admin.title}` };
}

export default async function AdminDashboardPage(
  props: PageProps<"/[lang]/admin">,
) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();

  const dict = await getDictionaryFor(locale);
  const stats = await getDashboardStats();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">{dict.admin.nav.dashboard}</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label={dict.admin.dashboard.revenue}
          value={formatPrice(stats.revenue, locale)}
        />
        <StatCard
          label={dict.admin.dashboard.ordersCount}
          value={stats.ordersCount}
        />
        <StatCard
          label={dict.admin.dashboard.customersCount}
          value={stats.customersCount}
        />
        <StatCard
          label={dict.admin.dashboard.projectsCount}
          value={stats.projectsCount}
        />
        <StatCard
          label={dict.admin.dashboard.requestsCount}
          value={stats.requestsCount}
        />
        <StatCard
          label={dict.admin.dashboard.softwareSales}
          value={formatPrice(stats.softwareSales.revenue, locale)}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart
          data={stats.revenueByDay}
          locale={locale}
          title={dict.admin.dashboard.revenueOverTime}
          noDataLabel={dict.admin.dashboard.noData}
        />
        <OrdersByStatusChart
          data={stats.ordersByStatus}
          statusLabels={dict.admin.orders.statuses}
          title={dict.admin.dashboard.ordersByStatus}
          noDataLabel={dict.admin.dashboard.noData}
        />
      </div>
    </div>
  );
}
