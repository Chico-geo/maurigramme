import type { PrismaClient } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function getDashboardStats(db: PrismaClient = prisma) {
  const [
    revenueAgg,
    ordersCount,
    customersCount,
    projectsCount,
    requestsCount,
    softwareSalesAgg,
    ordersByStatus,
    ordersLast30Days,
  ] = await Promise.all([
    db.payment.aggregate({ where: { status: "CONFIRMED" }, _sum: { amount: true } }),
    db.order.count(),
    db.user.count({ where: { role: "CUSTOMER" } }),
    db.portfolioProject.count({ where: { published: true } }),
    db.projectRequest.count({ where: { status: "NEW" } }),
    db.orderItem.aggregate({
      where: { type: "SOFTWARE_PRODUCT" },
      _sum: { subtotal: true },
      _count: true,
    }),
    db.order.groupBy({ by: ["status"], _count: true }),
    db.order.findMany({
      where: { createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } },
      select: { createdAt: true, items: { select: { subtotal: true } } },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  // Bucketed by day so the chart has a stable x-axis regardless of gaps.
  const byDay = new Map<string, number>();
  for (const order of ordersLast30Days) {
    const day = order.createdAt.toISOString().slice(0, 10);
    const total = order.items.reduce((sum, item) => sum + item.subtotal, 0);
    byDay.set(day, (byDay.get(day) ?? 0) + total);
  }

  return {
    revenue: revenueAgg._sum.amount ?? 0,
    ordersCount,
    customersCount,
    projectsCount,
    requestsCount,
    softwareSales: { revenue: softwareSalesAgg._sum.subtotal ?? 0, count: softwareSalesAgg._count },
    ordersByStatus: ordersByStatus.map((row) => ({ status: row.status, count: row._count })),
    revenueByDay: [...byDay.entries()].map(([date, revenue]) => ({ date, revenue })),
  };
}
