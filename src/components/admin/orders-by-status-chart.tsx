"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/card";

type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "REVIEW"
  | "COMPLETED"
  | "CANCELLED";

export function OrdersByStatusChart({
  data,
  statusLabels,
  title,
  noDataLabel,
}: {
  data: readonly { status: OrderStatus; count: number }[];
  statusLabels: Record<OrderStatus, string>;
  title: string;
  noDataLabel: string;
}) {
  const chartData = data.map((row) => ({
    status: statusLabels[row.status],
    count: row.count,
  }));

  return (
    <Card variant="outlined" padding="md">
      <h2 className="text-sm font-medium text-text-primary">{title}</h2>

      {chartData.length === 0 ? (
        <p className="mt-8 text-center text-sm text-text-subtle">
          {noDataLabel}
        </p>
      ) : (
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-hairline)"
              />
              <XAxis
                dataKey="status"
                tick={{ fontSize: 11, fill: "var(--color-text-subtle)" }}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "var(--color-text-subtle)" }}
                width={32}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--color-surface-overlay)",
                  border: "1px solid var(--color-border-subtle)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="count"
                fill="var(--color-accent-technical)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
