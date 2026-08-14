"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Locale } from "@/i18n/config";
import { formatPrice } from "@/lib/format-price";
import { Card } from "@/components/ui/card";

export function RevenueChart({
  data,
  locale,
  title,
  noDataLabel,
}: {
  data: readonly { date: string; revenue: number }[];
  locale: Locale;
  title: string;
  noDataLabel: string;
}) {
  return (
    <Card variant="outlined" padding="md">
      <h2 className="text-sm font-medium text-text-primary">{title}</h2>

      {data.length === 0 ? (
        <p className="mt-8 text-center text-sm text-text-subtle">
          {noDataLabel}
        </p>
      ) : (
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={[...data]}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-hairline)"
              />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: "var(--color-text-subtle)" }}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "var(--color-text-subtle)" }}
                tickFormatter={(v: number) => formatPrice(v, locale)}
                width={80}
              />
              <Tooltip
                formatter={(value) => formatPrice(Number(value), locale)}
                contentStyle={{
                  background: "var(--color-surface-overlay)",
                  border: "1px solid var(--color-border-subtle)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="var(--color-accent-premium)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
